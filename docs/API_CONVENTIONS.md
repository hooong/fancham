# Fancham API — 응답 형식 & 에러 코드 규약

백엔드 API의 응답 포맷과 에러 코드를 정의한다.
프론트엔드와 백엔드 모두 이 문서를 기준으로 구현한다.

---

## 1. 응답 포맷

### 1.1 성공 응답

모든 성공 응답은 `data` 키로 감싸서 반환한다.

```json
{
  "data": { ... }
}
```

목록 조회 (페이지네이션 포함 시):

```json
{
  "data": [ ... ],
  "meta": {
    "total": 100,
    "page": 1,
    "per_page": 20
  }
}
```

- `204 No Content` 응답(삭제 등)은 body 없이 반환한다.
- `meta`는 페이지네이션이 있는 경우에만 포함한다.

### 1.2 에러 응답

모든 에러 응답은 아래 형식을 따른다.

```json
{
  "error": {
    "code": "PREDICTION_CLOSED",
    "message": "예측 마감 시간이 지났습니다.",
    "detail": { ... }
  }
}
```

| 필드 | 설명 |
|---|---|
| `code` | 비즈니스 에러 코드 (아래 §2 참조). 클라이언트가 분기 처리에 사용한다. |
| `message` | 한국어 에러 메시지. 디버깅 및 로깅 용도. 클라이언트 UI 문구와 다를 수 있다. |
| `detail` | 선택 필드. 유효성 검사 실패 등 추가 컨텍스트가 필요한 경우에만 포함한다. |

### 1.3 FastAPI 구현 패턴

```python
# app/core/exceptions.py

from fastapi import HTTPException

class AppException(HTTPException):
    def __init__(self, status_code: int, code: str, message: str, detail: dict | None = None):
        super().__init__(status_code=status_code)
        self.code = code
        self.message = message
        self.extra_detail = detail

# app/core/error_handler.py — 전역 핸들러 등록
from fastapi import Request
from fastapi.responses import JSONResponse

async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
    body: dict = {"code": exc.code, "message": exc.message}
    if exc.extra_detail is not None:
        body["detail"] = exc.extra_detail
    return JSONResponse(status_code=exc.status_code, content={"error": body})
```

성공 응답 래핑은 Pydantic Response 모델로 처리한다.

```python
# 단일 객체
class UserResponse(BaseModel):
    data: UserSchema

# 목록
class LeaderboardResponse(BaseModel):
    data: list[LeaderboardEntrySchema]
    meta: PaginationMeta
```

---

## 2. 에러 코드 목록

HTTP 상태 코드와 비즈니스 에러 코드를 함께 관리한다.

### 2.1 인증 / 권한 (AUTH)

| 에러 코드 | HTTP | 발생 상황 |
|---|---|---|
| `AUTH_UNAUTHORIZED` | 401 | 인증 토큰 없음 또는 유효하지 않음 |
| `AUTH_FORBIDDEN` | 403 | 권한 없음 (Admin 전용 엔드포인트 등) |

### 2.2 유저 (USER)

| 에러 코드 | HTTP | 발생 상황 |
|---|---|---|
| `USER_NOT_FOUND` | 404 | 존재하지 않는 유저 |
| `USER_NICKNAME_TAKEN` | 409 | 닉네임 중복 |

### 2.3 그랑프리 (GRAND_PRIX)

| 에러 코드 | HTTP | 발생 상황 |
|---|---|---|
| `GP_NOT_FOUND` | 404 | 존재하지 않는 GP |
| `GP_NOT_OPEN` | 422 | 예측 제출/수정 불가 상태 (UPCOMING·CLOSED·COMPLETED) |
| `GP_RESULT_ALREADY_EXISTS` | 409 | 이미 결과가 입력된 GP에 재입력 시도 (MVP: 덮어쓰기 불가) |

### 2.4 예측 (PREDICTION)

| 에러 코드 | HTTP | 발생 상황 |
|---|---|---|
| `PREDICTION_NOT_FOUND` | 404 | 해당 GP의 내 예측이 없음 |
| `PREDICTION_ALREADY_EXISTS` | 409 | 이미 제출한 예측에 POST 재시도 (PUT 사용해야 함) |
| `PREDICTION_CLOSED` | 422 | `predict_close_at` 이후 제출 또는 수정 시도 |
| `PREDICTION_INCOMPLETE_RANKING` | 422 | 20명 전원 미배치 |
| `PREDICTION_DUPLICATE_DRIVER` | 422 | 드라이버 중복 배치 |

### 2.5 리그 (LEAGUE)

| 에러 코드 | HTTP | 발생 상황 |
|---|---|---|
| `LEAGUE_NOT_FOUND` | 404 | 존재하지 않는 리그 |
| `LEAGUE_INVITE_CODE_INVALID` | 404 | 유효하지 않은 초대 코드 |
| `LEAGUE_ALREADY_MEMBER` | 409 | 이미 참가한 리그에 재참가 시도 |
| `LEAGUE_ACCESS_DENIED` | 403 | 리그 멤버가 아닌 유저가 비공개 리그 조회 시도 |

### 2.6 점수 (SCORE)

| 에러 코드 | HTTP | 발생 상황 |
|---|---|---|
| `SCORE_NOT_FOUND` | 404 | 점수 데이터 없음 (GP 미완료 등) |

### 2.7 공통 (COMMON)

| 에러 코드 | HTTP | 발생 상황 |
|---|---|---|
| `VALIDATION_ERROR` | 422 | 요청 바디/쿼리 유효성 검사 실패 (Pydantic) |
| `INTERNAL_SERVER_ERROR` | 500 | 예기치 않은 서버 오류 |

> Pydantic 유효성 검사 실패는 FastAPI 기본 핸들러를 오버라이드해 `VALIDATION_ERROR` 코드를 포함하도록 통일한다.

---

## 3. 응답 예시

### 성공 — 단일 객체

```http
GET /users/me  →  200 OK
```
```json
{
  "data": {
    "id": "u_abc123",
    "nickname": "RedBullFan",
    "favorite_driver": "VER",
    "created_at": "2026-03-01T12:00:00Z"
  }
}
```

### 성공 — 목록 + 페이지네이션

```http
GET /leaderboard?page=1&per_page=20  →  200 OK
```
```json
{
  "data": [
    { "rank": 1, "nickname": "RedBullFan", "score": 312.5 },
    { "rank": 2, "nickname": "FerrariForever", "score": 298.0 }
  ],
  "meta": {
    "total": 847,
    "page": 1,
    "per_page": 20
  }
}
```

### 에러 — 단순

```http
POST /grand-prix/{id}/predictions  →  422 Unprocessable Entity
```
```json
{
  "error": {
    "code": "PREDICTION_CLOSED",
    "message": "예측 마감 시간이 지났습니다."
  }
}
```

### 에러 — detail 포함

```http
POST /grand-prix/{id}/predictions  →  422 Unprocessable Entity
```
```json
{
  "error": {
    "code": "PREDICTION_DUPLICATE_DRIVER",
    "message": "드라이버가 중복 배치되었습니다.",
    "detail": {
      "driver_id": "VER",
      "positions": [1, 3]
    }
  }
}
```

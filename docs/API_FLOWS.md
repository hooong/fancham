# Fancham — MVP 유저 스토리별 API 플로우

MVP 기능을 유저 스토리 단위로 정리하고, 각 스토리를 구현하는 데 필요한 API 호출 순서를 기술한다.
테스트 시트(`TEST_SHEET.md`) 작성의 기초 문서로 활용한다.

---

## 스토리 목록

| ID | 스토리 | 도메인 |
|---|---|---|
| S-01 | 소셜 로그인 & 온보딩 | User / Auth |
| S-02 | 메인 대시보드 조회 | GrandPrix / Score / League |
| S-03 | F1 캘린더 조회 | GrandPrix |
| S-04 | GP 상세 조회 (OPEN — 예측 전) | GrandPrix / Prediction |
| S-05 | GP 상세 조회 (OPEN — 예측 완료) | GrandPrix / Prediction |
| S-06 | 예측 제출 | Prediction |
| S-07 | 예측 수정 | Prediction |
| S-08 | GP 상세 조회 (COMPLETED — 결과 확인) | GrandPrix / Prediction / Score |
| S-09 | 리그 생성 | League |
| S-10 | 초대 코드로 리그 참가 | League |
| S-11 | 리그 상세 조회 | League / Score / Prediction |
| S-12 | 글로벌 리더보드 | Score |
| S-13 | 마이페이지 조회 | User / Score / Prediction |
| S-14 | 레이스 결과 입력 (Admin) | Score |

---

## S-01. 소셜 로그인 & 온보딩

**As a** 방문자
**I want to** Google 또는 Kakao 계정으로 로그인하고, 처음이라면 닉네임을 설정하고 싶다
**So that** 서비스에 참여할 수 있다

```
1. [Supabase Auth]  OAuth 리다이렉트 (Google / Kakao)   — 클라이언트 처리
2. GET  /users/me                                       → 기존 유저 여부 확인
   ├─ 신규 유저 (404)  → 온보딩 플로우 진입
   └─ 기존 유저 (200)  → 메인 대시보드로 이동

   [온보딩]
3. PATCH /users/me   { nickname }                       → 닉네임 설정 (Step 1)
4. PATCH /users/me   { favorite_driver }                → 응원 드라이버 설정 (Step 2, 선택)
5. GET   /users/me                                      → 프로필 확인 후 대시보드 이동
```

**관련 API**
- `GET /users/me`
- `PATCH /users/me`

---

## S-02. 메인 대시보드 조회

**As a** 로그인한 유저
**I want to** 대시보드에서 다음 GP 정보, 내 리그 현황, 최근 결과, 글로벌 순위를 한눈에 보고 싶다
**So that** 서비스 상태를 빠르게 파악할 수 있다

```
1. GET /grand-prix                      → 시즌 전체 GP 목록 (next race 판별용)
2. GET /grand-prix/{next_gp_id}/predictions/me  → 다음 GP 내 예측 상태
3. GET /leagues                         → 내 리그 목록 (최대 3개 미리보기)
4. GET /scores/season/me                → 글로벌 순위 + 시즌 누적 점수
5. GET /grand-prix/{last_gp_id}/scores  → 최근 GP 내 점수 (league_id 없이 개인 기준)
```

**관련 API**
- `GET /grand-prix`
- `GET /grand-prix/{id}/predictions/me`
- `GET /leagues`
- `GET /scores/season/me`
- `GET /grand-prix/{id}/scores`

---

## S-03. F1 캘린더 조회

**As a** 로그인한 유저
**I want to** 시즌 전체 GP 일정과 상태를 보고 싶다
**So that** 예측할 GP를 선택하거나, 지난 결과를 확인할 수 있다

```
1. GET /grand-prix          → 시즌 전체 GP 목록 (상태, 날짜, 내 점수 포함)
```

**관련 API**
- `GET /grand-prix`

---

## S-04. GP 상세 조회 (OPEN — 예측 전)

**As a** 로그인한 유저
**I want to** 예측 가능한 GP 상세 페이지에서 예측 현황과 리그 멤버 제출 상태를 보고 싶다
**So that** 예측을 제출하거나 동료들의 제출 여부를 확인할 수 있다

```
1. GET /grand-prix/{id}                                 → GP 기본 정보 + 드라이버 목록
2. GET /grand-prix/{id}/predictions/me                  → 내 예측 상태 확인 (없으면 404)
3. GET /grand-prix/{id}/predictions/status?league_id={}  → 소속 리그별 멤버 제출 현황
```

**관련 API**
- `GET /grand-prix/{id}`
- `GET /grand-prix/{id}/predictions/me`
- `GET /grand-prix/{id}/predictions/status`

---

## S-05. GP 상세 조회 (OPEN — 예측 완료)

**As a** 예측을 이미 제출한 유저
**I want to** 내 예측 요약을 확인하고, 마감 전이라면 수정 버튼을 볼 수 있다
**So that** 예측 내용을 검토하거나 수정할 수 있다

```
1. GET /grand-prix/{id}                                 → GP 정보 + 마감 시각 확인
2. GET /grand-prix/{id}/predictions/me                  → 내 예측 내용 조회 (200)
3. GET /grand-prix/{id}/predictions/status?league_id={}  → 리그 멤버 제출 현황
```

**관련 API**
- `GET /grand-prix/{id}`
- `GET /grand-prix/{id}/predictions/me`
- `GET /grand-prix/{id}/predictions/status`

---

## S-06. 예측 제출

**As a** 로그인한 유저
**I want to** 레이스 마감 전에 드라이버 순위와 패스티스트 랩을 예측하고 제출하고 싶다
**So that** 레이스 후 점수를 받을 수 있다

```
1. GET  /grand-prix/{id}                      → GP 상태(OPEN 여부) + 드라이버 목록 확인
2. POST /grand-prix/{id}/predictions          → 예측 제출
   body: { rank_prediction: [...], fastest_lap_driver_id }
3. GET  /grand-prix/{id}/predictions/me       → 제출 완료 확인 (완료 화면 표시용)
```

**관련 API**
- `GET /grand-prix/{id}`
- `POST /grand-prix/{id}/predictions`
- `GET /grand-prix/{id}/predictions/me`

**제약 조건**
- `predict_close_at` 이후 요청 시 → 422 에러 (서버 강제)
- 20명 전원 미배치 시 → 422 에러
- 드라이버 중복 배치 시 → 422 에러

---

## S-07. 예측 수정

**As a** 예측을 이미 제출한 유저
**I want to** 마감 전에 내 예측을 수정하고 싶다
**So that** 변심하거나 정보가 바뀐 경우 예측을 업데이트할 수 있다

```
1. GET /grand-prix/{id}/predictions/me        → 기존 예측 조회 (수정 화면 초기값)
2. PUT /grand-prix/{id}/predictions           → 예측 수정
   body: { rank_prediction: [...], fastest_lap_driver_id }
3. GET /grand-prix/{id}/predictions/me        → 수정 완료 확인
```

**관련 API**
- `GET /grand-prix/{id}/predictions/me`
- `PUT /grand-prix/{id}/predictions`

**제약 조건**
- `predict_close_at` 이후 요청 시 → 422 에러 (서버 강제)

---

## S-08. GP 상세 조회 (COMPLETED — 결과 확인)

**As a** 로그인한 유저
**I want to** 완료된 GP의 내 예측 결과, 레이스 실제 결과, 리그 내 순위를 보고 싶다
**So that** 예측 적중 여부와 점수를 확인할 수 있다

```
1. GET /grand-prix/{id}                         → GP 정보 + 실제 레이스 결과

[내 결과 탭]
2. GET /grand-prix/{id}/predictions/me          → 내 예측 내용
3. GET /grand-prix/{id}/scores                  → 내 점수 + breakdown

[리그 현황 탭]
4. GET /grand-prix/{id}/scores?league_id={}     → 리그 멤버별 이번 라운드 점수
```

**관련 API**
- `GET /grand-prix/{id}`
- `GET /grand-prix/{id}/predictions/me`
- `GET /grand-prix/{id}/scores`

---

## S-09. 리그 생성

**As a** 로그인한 유저
**I want to** 리그를 만들고 초대 코드를 받고 싶다
**So that** 친구들을 초대해 함께 경쟁할 수 있다

```
1. POST /leagues      → 리그 생성
   body: { name, is_public, season }
   response: { id, invite_code, ... }
```

**관련 API**
- `POST /leagues`

---

## S-10. 초대 코드로 리그 참가

**As a** 로그인한 유저
**I want to** 초대 코드를 입력하거나 초대 링크를 클릭해 리그에 참가하고 싶다
**So that** 친구 리그에서 함께 경쟁할 수 있다

```
1. POST /leagues/join    → 초대 코드로 참가
   body: { invite_code }
   response: { league_id, ... }
2. GET  /leagues/{id}    → 참가한 리그 상세로 이동
```

**관련 API**
- `POST /leagues/join`
- `GET /leagues/{id}`

**제약 조건**
- 이미 참가한 리그 재참가 시 → 409 에러
- 존재하지 않는 코드 → 404 에러

---

## S-11. 리그 상세 조회

**As a** 리그 멤버
**I want to** 시즌 순위, 라운드별 점수, 멤버 예측 비교를 보고 싶다
**So that** 리그 내 경쟁 현황을 파악할 수 있다

```
1. GET /leagues/{id}                              → 리그 기본 정보 + 멤버 목록

[시즌 순위 탭]
2. GET /leagues/{id}/leaderboard                  → 시즌 누적 순위

[라운드별 탭]
3. GET /leagues/{id}/rounds                       → 라운드 × 멤버 점수 매트릭스

[멤버 예측 비교 탭]
4. GET /grand-prix/{id}/predictions?league_id={}  → 선택한 GP의 멤버별 예측 내용
```

**관련 API**
- `GET /leagues/{id}`
- `GET /leagues/{id}/leaderboard`
- `GET /leagues/{id}/rounds`
- `GET /grand-prix/{id}/predictions`

---

## S-12. 글로벌 리더보드

**As a** 로그인한 유저
**I want to** 전체 유저 시즌 순위를 보고, 내 위치를 바로 확인하고 싶다
**So that** 글로벌 경쟁에서 내 위치를 파악할 수 있다

```
1. GET /scores/season/me     → 내 글로벌 순위 + 점수 (상단 고정 카드)
2. GET /leaderboard          → 전체 순위 목록 (페이지네이션)
   query: { page, per_page }
```

**관련 API**
- `GET /scores/season/me`
- `GET /leaderboard`

---

## S-13. 마이페이지 조회

**As a** 로그인한 유저
**I want to** 내 프로필, 시즌 요약, 예측 이력, 예측 통계를 보고 싶다
**So that** 시즌 성과를 돌아볼 수 있다

```
1. GET /users/me             → 프로필 정보

[시즌 요약]
2. GET /scores/season/me     → 누적 점수, 글로벌 순위, 참가 라운드

[예측 이력 탭]
3. GET /users/me/predictions  → 내 전체 예측 이력 (GP별 예측 내용 + 점수 포함)

[통계 탭]
※ 통계 필드는 `/users/me/predictions` 응답에 포함하거나 별도 API로 제공
```

**관련 API**
- `GET /users/me`
- `GET /scores/season/me`
- `GET /users/me/predictions`

---

## S-14. 레이스 결과 입력 (Admin)

**As a** 관리자
**I want to** 레이스 종료 후 최종 순위와 패스티스트 랩을 입력하고 싶다
**So that** 전체 유저 점수가 자동 계산된다

```
1. POST /admin/grand-prix/{id}/results
   body: { final_ranking: [{position, driver_id, fastest_lap}], published_at }
   → 결과 저장 + 전체 예측 유저 점수 일괄 계산 트리거
```

**관련 API**
- `POST /admin/grand-prix/{id}/results`

**제약 조건**
- Admin 권한 없는 유저 요청 시 → 403 에러
- 이미 결과가 입력된 GP 재입력 시 → MVP에서는 불가 (409 에러). Phase 2에서 덮어쓰기 + 점수 재계산 지원 예정

---

## API 커버리지 요약

| API | 사용 스토리 |
|---|---|
| `GET /users/me` | S-01, S-13 |
| `PATCH /users/me` | S-01 |
| `GET /grand-prix` | S-02, S-03, S-13 |
| `GET /grand-prix/{id}` | S-04, S-05, S-06, S-07, S-08 |
| `POST /grand-prix/{id}/predictions` | S-06 |
| `PUT /grand-prix/{id}/predictions` | S-07 |
| `GET /grand-prix/{id}/predictions/me` | S-02, S-04, S-05, S-06, S-07, S-08 |
| `GET /users/me/predictions` | S-13 |
| `GET /grand-prix/{id}/predictions` | S-11 |
| `GET /grand-prix/{id}/predictions/status` | S-04, S-05 |
| `GET /grand-prix/{id}/scores` | S-02, S-08, S-13 |
| `GET /scores/season/me` | S-02, S-12, S-13 |
| `GET /leaderboard` | S-12 |
| `POST /leagues` | S-09 |
| `POST /leagues/join` | S-10 |
| `GET /leagues` | S-02 |
| `GET /leagues/{id}` | S-10, S-11 |
| `GET /leagues/{id}/leaderboard` | S-11 |
| `GET /leagues/{id}/rounds` | S-11 |
| `POST /admin/grand-prix/{id}/results` | S-14 |

# Fancham API — 백엔드 가이드

FastAPI + Python 백엔드. 루트 컨텍스트는 `../CLAUDE.md` 참조.

**API 응답 포맷 & 에러 코드 규약: `../docs/API_CONVENTIONS.md` 필수 참조.**

## 실행

```bash
uv run uvicorn app.main:app --reload
```

## 의존성 관리 (uv)

```bash
uv add {패키지}          # 의존성 추가
uv add --dev {패키지}    # 개발 의존성 추가
uv sync                  # 의존성 설치 (uv.lock 기준)
uv run {명령}            # 가상환경 내 실행
```

## 아키텍처: DDD + Layered

의존성 방향: `presentation → application → domain ← infrastructure`

```
app/
├── domain/           # 순수 비즈니스 로직
│   └── {도메인}/
│       ├── entity.py       # 엔티티 & 값 객체
│       ├── repository.py   # 리포지토리 인터페이스 (ABC)
│       └── service.py      # 도메인 서비스
├── application/      # 유스케이스
│   └── {도메인}/
│       └── use_cases.py    # 트랜잭션 경계
├── infrastructure/   # 외부 의존성 구현체
│   ├── persistence/
│   │   ├── base.py         # SQLAlchemy Base
│   │   ├── models/         # ORM 모델
│   │   └── repositories/   # 리포지토리 구현체
│   ├── external/
│   │   └── openf1.py       # OpenF1 API 클라이언트 (httpx)
│   ├── cache/
│   │   └── redis.py        # Redis 클라이언트
│   └── database.py         # AsyncEngine, 세션 팩토리
├── presentation/
│   └── api/v1/
│       ├── router.py       # 전체 라우터 등록
│       ├── routes/         # 도메인별 FastAPI 라우터
│       └── schemas/        # Pydantic Request/Response
└── core/
    ├── config.py           # 환경변수 (pydantic-settings)
    └── container.py        # 의존성 주입 컨테이너
```

도메인: `grand_prix`, `prediction`, `league`, `score`, `user`

## 레이어별 규칙

### domain/
- **외부 라이브러리 import 금지.** SQLAlchemy, FastAPI, Redis, httpx 등 일절 사용 불가.
- 순수 Python 클래스 + dataclass 또는 Pydantic BaseModel (도메인 모델용).
- `repository.py`에는 ABC로 인터페이스만 선언. 구현은 `infrastructure/persistence/repositories/`에.

### application/
- 유스케이스 단위로 함수/클래스 구성.
- 트랜잭션 경계를 책임짐.
- domain service와 repository를 조합. infrastructure를 직접 import하지 않음 (DI로 주입받음).

### infrastructure/
- domain의 repository 인터페이스를 구현.
- ORM 모델(`models/`)은 domain 엔티티와 별개로 유지. 변환 로직 포함.
- 외부 API 호출은 `external/` 에만.

### presentation/
- FastAPI 라우터. 요청 검증 후 application 유스케이스 호출만.
- 비즈니스 로직을 routes에 작성하지 않는다.
- `schemas/`에 Request/Response Pydantic 모델 정의.

## 코딩 규칙

- 타입 힌트 필수.
- async/await 일관 사용 (SQLAlchemy asyncio, httpx async).
- Pydantic v2 사용. `model_validator`, `field_validator` 활용.
- 환경변수는 `core/config.py`의 `Settings`에서만 읽음.

## 개발 방식: TDD (필수)

**백엔드의 모든 기능은 TDD로 개발한다. 예외 없음.**

순서:
1. 실패하는 테스트를 먼저 작성한다 (Red)
2. 테스트를 통과하는 최소한의 코드를 작성한다 (Green)
3. 리팩터링한다 (Refactor)

구현 코드보다 테스트 코드가 항상 먼저 존재해야 한다.
테스트 없이 작성된 구현 코드는 잘못된 순서로 작업한 것이다.

## 테스트

```bash
uv run pytest
uv run pytest tests/unit/        # 단위 테스트만
uv run pytest tests/integration/ # 통합 테스트만
```

### 테스트 구조

- `tests/unit/domain/`: 외부 의존성 없는 순수 단위 테스트. domain 레이어의 엔티티/서비스 검증.
- `tests/integration/`: DB/Redis 포함 통합 테스트. 리포지토리 구현체, 유스케이스 검증.

### 테스트 작성 규칙

- 단위 테스트는 mock 없이 작성하는 것을 원칙으로 한다. domain이 외부 의존성이 없으므로 mock이 필요 없어야 정상.
- 리포지토리 인터페이스는 인메모리 구현체(`FakeXxxRepository`)를 만들어 application 유스케이스 테스트에 활용한다.
- 테스트 함수명은 `test_{행위}_{조건}_{기대결과}` 형식으로 작성한다.

## 환경변수

`.env.example` 참조. `.env`는 절대 커밋하지 않는다.

```
DATABASE_URL=postgresql+asyncpg://...
REDIS_URL=redis://...
SUPABASE_URL=https://...
SUPABASE_SERVICE_KEY=...
DEBUG=true
```

## DB 마이그레이션 (Alembic)

```bash
uv run alembic revision --autogenerate -m "{설명}"
uv run alembic upgrade head
uv run alembic downgrade -1
```

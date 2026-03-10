# Backend MVP 작업 계획 (Phase 1)

FastAPI + DDD + Layered Architecture. **모든 작업은 TDD로 진행한다 (테스트 먼저).**

---

## Milestone 0 — 프로젝트 기반 세팅

### `chore: initialize fastapi project structure`
- `app/main.py` — FastAPI 앱 생성, CORS 설정
- `app/core/config.py` — pydantic-settings 환경변수
- `app/presentation/api/v1/router.py` — 빈 라우터 등록
- 서버 기동 확인 (`GET /health` → 200)

### `chore: setup sqlalchemy async engine and session`
- `app/infrastructure/database.py` — AsyncEngine, AsyncSession, get_db 의존성
- `app/infrastructure/persistence/base.py` — DeclarativeBase

### `chore: initialize alembic`
- alembic 초기화, `alembic.ini`, `env.py` async 설정
- 빈 initial migration 생성

---

## Milestone 1 — User 도메인

### `feat(user): add user entity and repository interface`
- `domain/user/entity.py` — User 엔티티 (id, nickname, email, avatar_url, favorite_driver, favorite_team)
- `domain/user/repository.py` — UserRepository ABC (get_by_id, get_by_email, save)
- **테스트**: `tests/unit/domain/test_user_entity.py`

### `feat(user): add user orm model and repository implementation`
- `infrastructure/persistence/models/user.py` — SQLAlchemy User 모델
- `infrastructure/persistence/repositories/user.py` — UserRepository 구현체
- alembic migration: users 테이블
- **테스트**: `tests/integration/test_user_repository.py`

### `feat(user): add supabase jwt auth middleware`
- `app/core/auth.py` — Supabase JWT 검증, `get_current_user` FastAPI 의존성
- **테스트**: `tests/unit/test_auth.py` (유효/만료/위변조 토큰)

### `feat(user): add user use cases`
- `application/user/use_cases.py` — get_or_create_user (소셜 로그인 최초 가입 처리), update_profile
- **테스트**: `tests/unit/application/test_user_use_cases.py` (FakeUserRepository 사용)

### `feat(user): add user api routes`
- `presentation/api/v1/routes/user.py` — `GET /users/me`, `PATCH /users/me`
- `presentation/api/v1/schemas/user.py` — UserResponse, UpdateProfileRequest

---

## Milestone 2 — GrandPrix 도메인

### `feat(grand-prix): add grand prix and driver entities`
- `domain/grand_prix/entity.py` — GrandPrix, Driver 엔티티, GrandPrixStatus enum (UPCOMING/OPEN/CLOSED/COMPLETED/POSTPONED)
- `domain/grand_prix/repository.py` — GrandPrixRepository, DriverRepository ABC
- **테스트**: `tests/unit/domain/test_grand_prix_entity.py` (상태 전이, predict_close_at 계산)

### `feat(grand-prix): add grand prix orm models and repositories`
- `infrastructure/persistence/models/grand_prix.py` — GrandPrix, Driver ORM 모델
- `infrastructure/persistence/repositories/grand_prix.py` — 구현체
- alembic migration: grand_prix, drivers 테이블
- **테스트**: `tests/integration/test_grand_prix_repository.py`

### `feat(grand-prix): add openf1 api client`
- `infrastructure/external/openf1.py` — OpenF1 API 클라이언트 (httpx async)
  - 시즌 레이스 일정 조회
  - 드라이버 목록 조회
- **테스트**: `tests/unit/infrastructure/test_openf1_client.py` (pytest-httpx로 mock)

### `feat(grand-prix): add grand prix use cases`
- `application/grand_prix/use_cases.py`
  - get_season_calendar: 시즌 전체 GP 목록 조회
  - get_grand_prix_detail: GP 상세 조회
  - sync_from_openf1: OpenF1에서 데이터 동기화
- **테스트**: `tests/unit/application/test_grand_prix_use_cases.py`

### `feat(grand-prix): add grand prix api routes`
- `presentation/api/v1/routes/grand_prix.py`
  - `GET /grand-prix` — 시즌 캘린더
  - `GET /grand-prix/{id}` — GP 상세
- `presentation/api/v1/schemas/grand_prix.py` — GrandPrixResponse, DriverResponse

---

## Milestone 3 — Prediction 도메인

### `feat(prediction): add prediction entity and repository interface`
- `domain/prediction/entity.py` — Prediction 엔티티 (rank_prediction, fastest_lap_driver_id, submitted_at)
- `domain/prediction/repository.py` — PredictionRepository ABC
- **테스트**: `tests/unit/domain/test_prediction_entity.py`

### `feat(prediction): add prediction domain service`
- `domain/prediction/service.py` — PredictionService
  - validate_submittable: predict_close_at 이전인지 검증 (마감 후 제출 시 예외)
  - validate_rank_prediction: 드라이버 20명 전원 배치 여부 검증
- **테스트**: `tests/unit/domain/test_prediction_service.py` (마감 전/후, 드라이버 중복/누락)

### `feat(prediction): add prediction orm model and repository`
- `infrastructure/persistence/models/prediction.py` — Prediction ORM 모델 (rank_prediction은 JSONB)
- `infrastructure/persistence/repositories/prediction.py` — 구현체
- alembic migration: predictions 테이블
- **테스트**: `tests/integration/test_prediction_repository.py`

### `feat(prediction): add prediction use cases`
- `application/prediction/use_cases.py`
  - submit_prediction: 예측 제출 (마감 검증 포함)
  - update_prediction: 예측 수정 (마감 전만 가능)
  - get_prediction: 내 예측 조회
  - get_league_predictions: 리그 멤버 예측 현황 조회
- **테스트**: `tests/unit/application/test_prediction_use_cases.py`

### `feat(prediction): add prediction api routes`
- `presentation/api/v1/routes/prediction.py`
  - `POST /grand-prix/{id}/predictions` — 예측 제출
  - `PUT /grand-prix/{id}/predictions` — 예측 수정
  - `GET /grand-prix/{id}/predictions/me` — 내 예측 조회
  - `GET /grand-prix/{id}/predictions` — 리그 멤버 예측 현황 (query: league_id)
- `presentation/api/v1/schemas/prediction.py` — PredictionRequest, PredictionResponse

---

## Milestone 4 — Score 도메인

### `feat(score): add score entity and repository interface`
- `domain/score/entity.py` — Score 엔티티 (points, breakdown JSON, status: DNS/SCORED)
- `domain/score/repository.py` — ScoreRepository ABC
- **테스트**: `tests/unit/domain/test_score_entity.py`

### `feat(score): add score calculation domain service`
- `domain/score/service.py` — ScoreCalculationService
  - calculate: Prediction + RaceResult → Score 계산
  - 위치별 기준 점수 (P1=25 ~ P20=0.5)
  - ±1 오차 35%, ±2 오차 10%, ±3 이상 0점
  - 패스티스트 랩 +5점
  - TOP5 보너스 +10점, 퍼펙트 보너스 +20점 (중복 합산)
- **테스트**: `tests/unit/domain/test_score_calculation.py`
  - 정확한 예측, ±1/±2 오차, TOP5/퍼펙트 보너스, DNS, 동점자 처리 각각 검증

### `feat(score): add race result entity and repository`
- `domain/score/entity.py` — RaceResult 엔티티 추가 (final_ranking, published_at)
- `infrastructure/persistence/models/score.py` — Score, RaceResult ORM 모델
- `infrastructure/persistence/repositories/score.py` — 구현체
- alembic migration: scores, race_results 테이블
- **테스트**: `tests/integration/test_score_repository.py`

### `feat(score): add score calculation use case`
- `application/score/use_cases.py`
  - calculate_gp_scores: GP 결과 입력 후 전체 유저 점수 일괄 계산
  - get_gp_scores: GP별 점수 조회
  - get_season_scores: 시즌 누적 점수 조회
- **테스트**: `tests/unit/application/test_score_use_cases.py`

### `feat(score): add score api routes`
- `presentation/api/v1/routes/score.py`
  - `GET /grand-prix/{id}/scores` — GP별 점수 (query: league_id)
  - `GET /scores/season` — 시즌 누적 점수 (글로벌 리더보드용)
  - `GET /scores/season/me` — 내 시즌 점수

### `feat(score): add admin race result input api`
- `presentation/api/v1/routes/score.py` 추가
  - `POST /admin/grand-prix/{id}/results` — 레이스 결과 입력 (Admin 권한)
  - 결과 입력 시 점수 계산 자동 트리거

---

## Milestone 5 — League 도메인

### `feat(league): add league and league member entities`
- `domain/league/entity.py` — League 엔티티, LeagueMember 엔티티
- `domain/league/repository.py` — LeagueRepository ABC
- **테스트**: `tests/unit/domain/test_league_entity.py`

### `feat(league): add league domain service`
- `domain/league/service.py` — LeagueService
  - generate_invite_code: 초대 코드 생성 (형식: FC-XXXX-XXXX)
  - validate_join: 리그 참가 가능 여부 검증 (중복 가입 방지)
- **테스트**: `tests/unit/domain/test_league_service.py`

### `feat(league): add league orm models and repository`
- `infrastructure/persistence/models/league.py` — League, LeagueMember ORM 모델
- `infrastructure/persistence/repositories/league.py` — 구현체
- alembic migration: leagues, league_members 테이블
- **테스트**: `tests/integration/test_league_repository.py`

### `feat(league): add league use cases`
- `application/league/use_cases.py`
  - create_league: 리그 생성 (초대 코드 자동 발급)
  - join_league_by_code: 초대 코드로 참가
  - get_my_leagues: 내 리그 목록
  - get_league_detail: 리그 상세 (멤버 목록)
  - get_league_leaderboard: 리그 시즌 누적 순위
  - get_league_round_scores: 라운드별 점수 테이블
- **테스트**: `tests/unit/application/test_league_use_cases.py`

### `feat(league): add league api routes`
- `presentation/api/v1/routes/league.py`
  - `POST /leagues` — 리그 생성
  - `GET /leagues` — 내 리그 목록
  - `GET /leagues/{id}` — 리그 상세
  - `GET /leagues/{id}/leaderboard` — 시즌 순위
  - `GET /leagues/{id}/rounds` — 라운드별 점수
  - `POST /leagues/join` — 초대 코드로 참가
- `presentation/api/v1/schemas/league.py` — LeagueResponse, LeaderboardResponse 등

---

## Milestone 6 — 마무리

### `feat: add global leaderboard endpoint`
- `GET /leaderboard` — 시즌 전체 글로벌 순위 (페이지네이션, 내 위치 포함)
- **테스트**: `tests/integration/test_leaderboard.py`

### `feat: add gp prediction status endpoint`
- `GET /grand-prix/{id}/predictions/status` — 리그 멤버 예측 제출 현황 (DNS 포함)

### `chore: add pagination utility`
- 공통 페이지네이션 응답 스키마 및 유틸리티

### `chore: add error handling and exception mapping`
- 도메인 예외 → HTTP 상태 코드 매핑
- 전역 exception handler 등록

### `chore: finalize alembic migrations`
- 전체 마이그레이션 정리 및 검증

---

## 작업 순서 요약

```
M0 (기반) → M1 (User/Auth) → M2 (GrandPrix) → M3 (Prediction) → M4 (Score) → M5 (League) → M6 (마무리)
```

각 Milestone은 이전 Milestone 완료 후 시작한다. Score 계산 로직(M4)은 핵심 비즈니스 로직으로 테스트를 가장 촘촘하게 작성한다.

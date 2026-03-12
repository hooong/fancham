# Fancham (Fans' Championship)

F1 그랑프리 순위를 예측하고 팬들끼리 경쟁하는 예측 리그 플랫폼.

## 핵심 문서

- `docs/PRD.md` — 기능 정의, 데이터 모델, 개발 우선순위
- `docs/WIREFRAME.md` — 화면 설계서 (ASCII 와이어프레임)
- `docs/SCORE_SIMULATION.md` — 점수 시스템 시뮬레이션 결과 및 밸런스 분석
- `docs/API_CONVENTIONS.md` — API 응답 포맷 & 에러 코드 규약
- `docs/API_FLOWS.md` — MVP 유저 스토리별 API 호출 흐름

## 모노레포 구조

```
fancham/
├── backend/          # FastAPI 백엔드  →  backend/CLAUDE.md
├── frontend/         # Next.js 프론트엔드  →  frontend/CLAUDE.md
├── infra/
│   └── terraform/    # AWS 인프라 코드 (Terraform)
└── docs/
```

## 기술 스택

| 영역 | 선택 | 비고 |
|---|---|---|
| Frontend | Next.js (TypeScript) | App Router |
| Backend | FastAPI (Python) | DDD + Layered Architecture |
| DB | PostgreSQL | 로컬/개발: Neon.tech |
| Cache | Redis | 로컬/개발: Upstash |
| Auth | Supabase Auth | Google + Kakao OAuth |
| Python 패키지 | uv | `uv add`, `uv run` |
| Infra as Code | Terraform | AWS 전환 시 사용 |
| F1 데이터 | OpenF1 API | 무료 |

**소셜 로그인은 Google과 Kakao만 지원한다. Apple 로그인은 지원하지 않는다.**

## 도메인 핵심 규칙

### GrandPrix 상태 전이
`UPCOMING → OPEN → CLOSED → COMPLETED` (취소 시 `POSTPONED`)

- `OPEN`: 레이스 시작 전, 예측 가능 구간
- `CLOSED`: `race_start_at - 1시간` = `predict_close_at` 도달 시. 이후 예측 수정/신규 불가 (엄격히 강제)
- `COMPLETED`: 레이스 결과 입력 완료 후

### 예측 마감 및 DNS
- `predict_close_at` 이후 예측 제출 및 수정 불가
- 미제출 유저: `DNS (Did Not Submit)` 상태, 점수 0점 (패널티 없음)

### 점수 계산 요약 (상세: `docs/PRD.md §2.3`, 시뮬레이션: `docs/SCORE_SIMULATION.md`)

| 조건 | 점수 |
|---|---|
| 정확한 위치 (diff=0) | 위치별 기준 점수 (P1=25 ~ P20=0.5) |
| ±1칸 오차 | 기준 점수 × 35% |
| ±2칸 오차 | 기준 점수 × 10% |
| ±3칸 이상 | 0점 |
| 패스티스트 랩 정확 | +5점 |
| TOP5 보너스 (1~5위 전원 정확) | +10점 |
| 퍼펙트 보너스 (1~10위 전원 정확) | +20점 (TOP5와 중복 합산) |

동점자: `submitted_at` 빠른 유저가 상위.

## MVP 범위 (Phase 1)

구현 대상:
- 소셜 로그인 (Google, Kakao)
- F1 캘린더 표시
- 레이스 순위 예측 (드래그앤드롭)
- 패스티스트 랩 예측
- 점수 자동 계산
- 글로벌 리더보드
- 그룹 리그 생성 & 초대

**Phase 2 기능(실시간 대시보드, 푸시 알림 등)은 MVP 완료 전까지 구현하지 않는다.**

## 작업 및 커밋 규칙

- 작업 단위는 `backend/docs/tasks.md`, `frontend/docs/tasks.md`, `infra/docs/tasks.md`에 정의된 커밋 단위를 따른다.
- 각 커밋 단위의 작업이 완료되면 즉시 커밋한다. 여러 단위를 묶어서 커밋하지 않는다.
- 커밋 메시지는 tasks.md에 명시된 커밋 메시지를 그대로 사용한다.
- 커밋 메시지에 `Co-Authored-By` 등 AI 관련 내용을 절대 포함하지 않는다.
- 커밋 전 lint와 테스트가 모두 통과해야 한다. 둘 중 하나라도 실패하면 커밋하지 않는다.

### 커밋 전 체크리스트

백엔드 (`backend/`):

```bash
uv run ruff check .        # lint
uv run ruff format --check . # format
uv run pytest              # 테스트
```

프론트엔드 (`frontend/`):

```bash
npm run lint               # ESLint
npm run build              # 타입 체크 포함
```

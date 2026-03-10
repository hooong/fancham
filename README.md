# 🏁 Fans' Championship (팬스 챔피언십)

F1 그랑프리 순위를 예측하고, 예측 정확도로 팬들끼리 경쟁하는 예측 리그 플랫폼.

## 주요 기능

- **예측**: 레이스 시작 1시간 전까지 전체 순위 & 패스티스트 랩 예측
- **점수**: F1 포인트 시스템 기반 점수 + 보너스 체계 (TOP5, 퍼펙트)
- **리그**: 친구와 그룹 리그를 만들어 시즌 내내 경쟁
- **글로벌 랭킹**: 전체 유저 시즌 누적 점수 기반 순위

## 기술 스택

| 영역 | 스택 |
| --- | --- |
| Frontend | Next.js (TypeScript), Tailwind CSS |
| Backend | FastAPI (Python), SQLAlchemy, Alembic |
| Database | PostgreSQL |
| Cache | Redis |
| Auth | Supabase Auth (Google, Kakao) |
| F1 데이터 | OpenF1 API |
| Infra | Terraform (AWS) |

## 프로젝트 구조

```text
fancham/
├── backend/    # FastAPI 백엔드 (DDD + Layered Architecture)
├── frontend/   # Next.js 프론트엔드
├── infra/
│   └── terraform/  # AWS 인프라
└── docs/
    ├── PRD.md
    ├── WIREFRAME.md
    └── SCORE_SIMULATION.md
```

## 시작하기

### 백엔드

```bash
cd backend

# 의존성 설치
uv sync

# 환경변수 설정
cp .env.example .env
# .env 파일 편집

# DB 마이그레이션
uv run alembic upgrade head

# 서버 실행
uv run uvicorn app.main:app --reload
```

### 프론트엔드

```bash
cd frontend

# 의존성 설치
npm install

# 환경변수 설정
cp .env.example .env.local
# .env.local 파일 편집

# 개발 서버 실행
npm run dev
```

## 문서

- [PRD](docs/PRD.md) — 서비스 기획서
- [Wireframe](docs/WIREFRAME.md) — 화면 설계서
- [Score Simulation](docs/SCORE_SIMULATION.md) — 점수 시스템 밸런스 분석

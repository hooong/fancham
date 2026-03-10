# Fancham Web — 프론트엔드 가이드

Next.js (TypeScript) 프론트엔드. 루트 컨텍스트는 `../CLAUDE.md` 참조.

## 실행

```bash
npm run dev
npm run build
npm run lint
```

## 기술 스택

| 라이브러리 | 용도 |
|---|---|
| Next.js (App Router) | 프레임워크 |
| TypeScript | 언어 |
| Tailwind CSS | 스타일링 |
| Supabase Auth | 인증 (Google, Kakao) |
| dnd-kit | 예측 입력 드래그앤드롭 |
| Framer Motion | 점수 확정 애니메이션 |

## 디렉터리 구조

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/
│   │   └── login/          # 로그인 페이지
│   └── (main)/             # 로그인 후 레이아웃
│       ├── page.tsx         # 메인 대시보드
│       ├── calendar/        # F1 캘린더
│       ├── grand-prix/[id]/ # 그랑프리 상세
│       │   ├── page.tsx
│       │   ├── predict/     # 예측 입력
│       │   └── live/        # 실시간 대시보드 (Phase 2)
│       ├── leagues/
│       │   ├── page.tsx     # 내 리그 목록
│       │   ├── create/
│       │   ├── [id]/
│       │   └── join/[code]/
│       ├── leaderboard/
│       └── profile/
├── components/
│   ├── ui/                 # 범용 UI 컴포넌트
│   └── features/           # 기능별 컴포넌트
│       ├── grand-prix/
│       ├── leagues/
│       ├── predictions/
│       └── leaderboard/
├── lib/
│   ├── api/                # 백엔드 API 클라이언트
│   └── supabase/           # Supabase 클라이언트
└── types/                  # 공유 타입 정의
```

## 라우트 구조 (PRD §5)

| URL | 페이지 |
|---|---|
| `/` | 메인 대시보드 (비로그인: 랜딩) |
| `/login` | 로그인 |
| `/calendar` | F1 캘린더 |
| `/grand-prix/:id` | 그랑프리 상세 |
| `/grand-prix/:id/predict` | 예측 입력 |
| `/grand-prix/:id/live` | 실시간 대시보드 (Phase 2) |
| `/leagues` | 내 리그 목록 |
| `/leagues/create` | 리그 생성 |
| `/leagues/:id` | 리그 상세 |
| `/leagues/join/:code` | 초대 코드 참가 |
| `/leaderboard` | 글로벌 리더보드 |
| `/profile` | 마이페이지 |

## 코딩 규칙

- 컴포넌트는 Server Component 우선. 상호작용이 필요한 경우에만 `'use client'`.
- 비즈니스 로직을 컴포넌트에 작성하지 않는다. `lib/` 또는 Server Action으로 분리.
- `components/ui/`는 도메인 의존성 없는 범용 컴포넌트만. (버튼, 카드, 모달 등)
- `components/features/`는 특정 도메인에 종속된 컴포넌트.

## UX 언어 (F1 용어 활용, PRD §4.1)

UI 텍스트 작성 시 일관되게 사용:

| 상황 | 표시 |
|---|---|
| 예측 미제출 (마감 후) | `DNS — Did Not Submit` |
| 예측 제출 완료 | `On the Grid` |
| 점수 확정 | `Chequered Flag` 아이콘 |
| 리그 1위 | `Championship Leader` |
| 예측 마감 임박 | `Final Lap — XX분 남음` |

## 인증 (Supabase Auth)

- Google, Kakao OAuth만 지원. Apple 로그인 없음.
- `lib/supabase/`에 클라이언트 초기화. 서버/클라이언트 분리.
- 로그인 후 최초 가입 시 온보딩 플로우: 닉네임 설정 → 응원 드라이버 선택(선택).

## GrandPrix 상태별 UI 분기

| 상태 | 배지 색상 | 예측 버튼 |
|---|---|---|
| UPCOMING | 회색 | 비활성 |
| OPEN | 빨강 | 활성 |
| CLOSED (레이스 중) | 주황 | 비활성 (실시간 보기) |
| COMPLETED | 초록 | 없음 (결과 보기) |

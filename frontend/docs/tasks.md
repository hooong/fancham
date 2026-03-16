# Frontend MVP 작업 계획 (Phase 1)

Next.js (App Router, TypeScript) + Tailwind CSS + Supabase Auth.

---

## Milestone 0 — 프로젝트 기반 세팅

### ✅ `chore: initialize next.js project`

- Next.js App Router + TypeScript + Tailwind CSS 설치
- 절대 경로 설정 (`@/`)
- `src/` 디렉터리 구조 생성

### ✅ `chore: setup supabase auth client`

- `lib/supabase/client.ts` — 브라우저용 Supabase 클라이언트
- `lib/supabase/server.ts` — 서버 컴포넌트용 Supabase 클라이언트
- `middleware.ts` — 인증 세션 갱신 미들웨어

### ✅ `chore: setup api client`

- `lib/api/client.ts` — fetch 래퍼 (baseURL, 인증 헤더 자동 주입)
- `lib/api/types.ts` — 공통 응답 타입 (PageResponse 등)

### ✅ `chore: setup base ui components`

- `components/ui/Button.tsx`
- `components/ui/Card.tsx`
- `components/ui/Badge.tsx` — 상태 배지 (OPEN/CLOSED/COMPLETED/UPCOMING)
- `components/ui/Modal.tsx`
- `components/ui/Spinner.tsx`

---

## Milestone 1 — 레이아웃 & 인증

### ✅ `feat(layout): add root layout with gnb`

- `app/(main)/layout.tsx` — 로그인 후 공통 레이아웃
- `components/ui/Gnb.tsx` — 상단 네비게이션 바 (데스크탑)
- `components/ui/BottomTabBar.tsx` — 하단 탭 바 (모바일)
- 반응형 전환 처리

### ✅ `feat(auth): add login page`

- `app/(auth)/login/page.tsx` — 로그인 페이지
- Google 로그인 버튼
- Kakao 로그인 버튼
- 비로그인 접근 시 `/login`으로 리다이렉트 처리 (middleware)

### ✅ `feat(auth): add onboarding flow`

- `app/(auth)/onboarding/page.tsx` — 최초 가입 시 1회 진행
- Step 1: 닉네임 설정 (중복 확인 API 연동)
- Step 2: 응원 드라이버 선택 (선택 사항, 건너뛰기 가능)
- 온보딩 완료 후 메인 대시보드로 이동

---

## Milestone 2 — 메인 대시보드

### ☐ `feat(dashboard): add next race card`

- `components/features/grand-prix/NextRaceCard.tsx`
- 다음 GP 정보 (라운드, 서킷, 날짜)
- 상태별 UI 분기:
  - OPEN: 빨간 배지 + "예측하러 가기" 버튼
  - CLOSED: 주황 배지 "RACE IN PROGRESS" + "실시간 보기" 버튼 (비활성, Phase 2)
  - COMPLETED: 초록 배지 + "결과 보기" 버튼
  - 예측 완료: "On the Grid ✓" + "예측 수정" 버튼
- "Final Lap — XX분 남음" 카운트다운

### ☐ `feat(dashboard): add my leagues preview`

- `components/features/leagues/MyLeaguesPreview.tsx`
- 참가 리그 목록 (최대 3개, 순위/점수 표시)
- "리그 전체 보기" 링크

### ☐ `feat(dashboard): add recent gp result card`

- `components/features/grand-prix/RecentGpCard.tsx`
- 직전 GP 내 점수 및 그룹 내 순위 요약
- "결과 보기" 링크

### ☐ `feat(dashboard): add global rank summary`

- `components/features/leaderboard/GlobalRankSummary.tsx`
- 내 글로벌 순위 및 시즌 누적 점수 표시

### ✅ `feat(dashboard): compose main dashboard page`

- `app/(main)/page.tsx` — 위 컴포넌트 조합 (인라인 구현)
- 비로그인: 랜딩 페이지 (서비스 소개 + 로그인 버튼)
- 로그인: 대시보드

---

## Milestone 3 — F1 캘린더

### ☐ `feat(calendar): add gp list item component`

- `components/features/grand-prix/GpListItem.tsx`
- 라운드 번호, 국기, GP명, 날짜, 상태 배지
- COMPLETED 시 내 점수 표시
- OPEN 시 "예측하기" 버튼 + 마감까지 시간 표시

### ✅ `feat(calendar): add calendar page`

- `app/(main)/calendar/page.tsx`
- 전체 시즌 GP 목록 (Server Component로 데이터 패칭)
- 현재 라운드 자동 스크롤

---

## Milestone 4 — GP 상세

### ☐ `feat(gp-detail): add gp status banner`

- `components/features/grand-prix/GpStatusBanner.tsx`
- 상태별 배너 (OPEN: 마감 카운트다운, CLOSED: 진행 중, COMPLETED: 완료)

### ☐ `feat(gp-detail): add my prediction status card`

- `components/features/predictions/MyPredictionStatusCard.tsx`
- 예측 완료: "On the Grid ✓" + 예측 요약 + 수정 버튼 (마감 전)
- 미예측: 경고 + "지금 예측하기" 버튼
- DNS: "DNS — Did Not Submit" 표시

### ☐ `feat(gp-detail): add league prediction status`

- `components/features/predictions/LeaguePredictionStatus.tsx`
- 소속 리그별 멤버 예측 제출 현황 (On the Grid / 미제출)

### ☐ `feat(gp-detail): add gp result tabs`

- `components/features/grand-prix/GpResultTabs.tsx` — COMPLETED 상태 탭
- [내 결과] 탭: 예측 vs 실제 비교 테이블 (✅/❌/△ 표시 + 점수)
- [레이스 결과] 탭: 포디엄 + 전체 순위
- [리그 현황] 탭: 이번 라운드 리그 점수 및 순위 변동

### ✅ `feat(gp-detail): compose gp detail page`

- `app/(main)/grand-prix/[id]/page.tsx`
- 상태에 따라 컴포넌트 조합 (인라인 구현)

---

## Milestone 5 — 예측 입력

### ☐ `feat(predict): add driver pool component`

- `components/features/predictions/DriverPool.tsx`
- 20명 드라이버 카드 그리드
- 배치된 드라이버는 풀에서 제거

### ☐ `feat(predict): add rank prediction drag and drop`

- `components/features/predictions/RankPrediction.tsx`
- dnd-kit 기반 드래그앤드롭 순위 배치 (P1~P20)
- 모바일: 탭으로 순서 배치, 길게 누르면 순서 변경

### ☐ `feat(predict): add fastest lap selection`

- `components/features/predictions/FastestLapPicker.tsx`
- 드라이버 카드 그리드에서 1명 선택

### ☐ `feat(predict): add prediction submit modal`

- `components/features/predictions/SubmitModal.tsx`
- 제출 확인 모달 (마감 시각 표시)

### ☐ `feat(predict): add prediction complete screen`

- `components/features/predictions/PredictionComplete.tsx`
- "On the Grid!" 완료 화면
- 예측 요약 + 수정/메인 버튼

### ✅ `feat(predict): compose prediction page`

- `app/(main)/grand-prix/[id]/predict/page.tsx`
- Step 1 (순위) → Step 2 (패스티스트 랩) → 제출 → 완료 플로우 (인라인 구현)
- 마감 시각 지난 GP 접근 시 차단

---

## Milestone 6 — 리그

### ✅ `feat(league): add league list page`

- `app/(main)/leagues/page.tsx`
- 내 리그 목록 (순위, 점수, 다음 GP 예측 현황)
- "리그 만들기" 버튼, "초대 코드로 참가" 버튼

### ✅ `feat(league): add league create page`

- `app/(main)/leagues/create/page.tsx`
- 리그 이름 입력, 공개/비공개 설정
- 생성 완료 → 초대 코드 화면 (복사/공유 버튼)

### ✅ `feat(league): add league join page`

- `app/(main)/leagues/join/[code]/page.tsx`
- 초대 코드 입력 또는 링크로 직접 접근
- 참가 확인 → 리그 상세 이동

### ☐ `feat(league): add league season leaderboard tab`

- `components/features/leagues/SeasonLeaderboard.tsx`
- 시즌 누적 순위 테이블 (닉네임, 점수, DNS 횟수)

### ☐ `feat(league): add league round scores tab`

- `components/features/leagues/RoundScoresTable.tsx`
- 라운드 × 멤버 점수 매트릭스 테이블

### ☐ `feat(league): add league prediction compare tab`

- `components/features/leagues/PredictionCompare.tsx`
- 라운드 선택 → 멤버별 예측 내용 비교 테이블

### ✅ `feat(league): compose league detail page`

- `app/(main)/leagues/[id]/page.tsx`
- 3개 탭 조합 (시즌 순위 / 라운드별 / 멤버 예측 비교) (인라인 구현)
- 리그 오너: 초대 링크 공유 버튼 표시

---

## Milestone 7 — 글로벌 리더보드 & 마이페이지

### ✅ `feat(leaderboard): add global leaderboard page`

- `app/(main)/leaderboard/page.tsx`
- 내 순위 고정 카드 (상위 XX%)
- 전체 순위 목록 (페이지네이션)
- 내 위치 하이라이트 및 앵커 스크롤

### ☐ `feat(profile): add prediction history tab`

- `components/features/profile/PredictionHistory.tsx`
- 라운드별 예측 결과 요약 (점수, 핵심 예측 적중 여부)
- "상세 보기" → GP 상세 내 결과 탭으로 이동

### ☐ `feat(profile): add prediction stats tab`

- `components/features/profile/PredictionStats.tsx`
- P1 적중률, TOP3 평균 적중률, 패스티스트 랩 적중률
- 가장 많이 예측한 드라이버

### ✅ `feat(profile): compose profile page`

- `app/(main)/profile/page.tsx`
- 프로필 카드 (닉네임, 응원 드라이버, 가입일)
- 시즌 요약 (누적 점수, 글로벌 순위, 참가 라운드)
- 예측 이력 / 통계 탭 (인라인 구현)

---

## 작업 순서 요약

```
M0 (기반/UI) → M1 (레이아웃/인증) → M2 (대시보드) → M3 (캘린더)
→ M4 (GP 상세) → M5 (예측 입력) → M6 (리그) → M7 (리더보드/마이페이지)
```

백엔드 Milestone과 대응 관계:

| 프론트 | 필요한 백엔드 API |
|---|---|
| M1 (인증) | BE M1 (User/Auth) |
| M2~M3 (대시보드/캘린더) | BE M2 (GrandPrix) |
| M4~M5 (GP 상세/예측) | BE M3 (Prediction) |
| M5 (예측 결과) | BE M4 (Score) |
| M6 (리그) | BE M5 (League) |
| M7 (리더보드) | BE M4, M6 (Score, Leaderboard) |

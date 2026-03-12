# Fancham — 테스트 케이스 목록

API_FLOWS.md의 유저 스토리를 기준으로 작성한 테스트 케이스 목록.
레이어별 테스트 종류: **단위(U)** / **통합(I)** / **API(A)**

---

## 레이어 범례

| 기호 | 설명 | 위치 |
|---|---|---|
| U | 단위 테스트 (외부 의존성 없음) | `tests/unit/` |
| I | 통합 테스트 (DB/Redis 포함) | `tests/integration/` |
| A | API 테스트 (HTTP 엔드포인트) | `tests/integration/api/` |

---

## Domain 레이어 — 엔티티 & 서비스 단위 테스트

### User 엔티티 (`tests/unit/domain/test_user_entity.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| US-U-E01 | `test_user_nickname_cannot_be_empty` | 빈 닉네임 → 예외 발생 |
| US-U-E02 | `test_user_nickname_max_length` | 닉네임 최대 길이 초과 → 예외 발생 |
| US-U-E03 | `test_user_has_no_nickname_when_first_created` | 신규 유저 생성 시 닉네임 미설정 상태 |
| US-U-E04 | `test_user_favorite_driver_is_optional` | favorite_driver 미설정 → 정상 생성 |
| US-U-E05 | `test_user_is_onboarded_only_when_nickname_set` | 닉네임 설정 전 → 온보딩 미완료 상태 |

### GrandPrix 엔티티 (`tests/unit/domain/test_grand_prix_entity.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| GP-U-E01 | `test_predict_close_at_is_one_hour_before_race_start` | `predict_close_at == race_start_at - 1h` |
| GP-U-E02 | `test_status_transition_upcoming_to_open` | UPCOMING → OPEN 전이 정상 |
| GP-U-E03 | `test_status_transition_open_to_closed` | OPEN → CLOSED 전이 정상 |
| GP-U-E04 | `test_status_transition_closed_to_completed` | CLOSED → COMPLETED 전이 정상 |
| GP-U-E05 | `test_status_transition_invalid_raises_error` | 역방향 전이 시 예외 발생 |
| GP-U-E06 | `test_is_open_for_prediction_when_open_and_before_close` | OPEN 상태 + 마감 전 → 예측 가능 |
| GP-U-E07 | `test_is_not_open_for_prediction_when_closed` | CLOSED 상태 → 예측 불가 |
| GP-U-E08 | `test_postponed_status_is_terminal` | POSTPONED 상태에서 다른 상태로 전이 불가 |

### Prediction 엔티티 (`tests/unit/domain/test_prediction_entity.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| PD-U-E01 | `test_prediction_rank_prediction_preserves_order` | rank_prediction 리스트 순서 보존 |
| PD-U-E02 | `test_prediction_submitted_at_is_set_on_creation` | submitted_at 생성 시점에 자동 기록 |
| PD-U-E03 | `test_prediction_fastest_lap_can_be_none` | fastest_lap_driver_id 미설정 허용 |
| PD-U-E04 | `test_prediction_update_changes_submitted_at` | 예측 수정 시 submitted_at 갱신 |

### Score 엔티티 (`tests/unit/domain/test_score_entity.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| SC-U-E01 | `test_score_status_dns_when_no_prediction` | 미제출 → status=DNS |
| SC-U-E02 | `test_score_status_scored_when_calculated` | 점수 계산 완료 → status=SCORED |
| SC-U-E03 | `test_score_breakdown_is_valid_json` | breakdown 필드가 JSON 직렬화 가능 |
| SC-U-E04 | `test_score_points_cannot_be_negative` | points 음수 불가 |

### League 엔티티 (`tests/unit/domain/test_league_entity.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| LG-U-E01 | `test_league_name_cannot_be_empty` | 빈 리그명 → 예외 발생 |
| LG-U-E02 | `test_league_owner_is_automatically_a_member` | 리그 생성 시 owner가 멤버 목록에 포함 |
| LG-U-E03 | `test_league_invite_code_is_set_on_creation` | 생성 시 invite_code 존재 |
| LG-U-E04 | `test_league_member_joined_at_is_recorded` | LeagueMember joined_at 기록 |
| LG-U-E05 | `test_league_is_public_defaults_to_false` | is_public 기본값 False |

### Prediction 서비스 (`tests/unit/domain/test_prediction_service.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| PR-U-01 | `test_validate_submittable_before_close_at_succeeds` | 마감 전 제출 → 검증 통과 |
| PR-U-02 | `test_validate_submittable_after_close_at_raises_error` | 마감 후 제출 → 예외 발생 (422 근거) |
| PR-U-03 | `test_validate_submittable_exactly_at_close_at_raises_error` | 마감 시각 정각 → 예외 발생 |
| PR-U-04 | `test_validate_rank_prediction_with_20_unique_drivers_succeeds` | 20명 전원 배치 → 검증 통과 |
| PR-U-05 | `test_validate_rank_prediction_with_missing_driver_raises_error` | 드라이버 누락 → 예외 발생 (422 근거) |
| PR-U-06 | `test_validate_rank_prediction_with_duplicate_driver_raises_error` | 드라이버 중복 배치 → 예외 발생 (422 근거) |
| PR-U-07 | `test_validate_rank_prediction_with_less_than_20_raises_error` | 20명 미만 배치 → 예외 발생 |
| PR-U-08 | `test_validate_rank_prediction_with_invalid_position_raises_error` | 위치 값 범위 초과(1~20 외) → 예외 발생 |

### Score 계산 서비스 (`tests/unit/domain/test_score_calculation.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| SC-U-01 | `test_exact_match_p1_scores_25` | P1 정확 예측 → 25점 |
| SC-U-02 | `test_exact_match_p2_scores_18` | P2 정확 예측 → 18점 |
| SC-U-03 | `test_exact_match_p10_scores_1` | P10 정확 예측 → 1점 |
| SC-U-04 | `test_exact_match_p11_to_p20_scores_0_5` | P11~P20 정확 예측 → 0.5점 |
| SC-U-05 | `test_off_by_one_applies_35_percent` | ±1 오차 → 기준 점수 × 35% |
| SC-U-06 | `test_off_by_two_applies_10_percent` | ±2 오차 → 기준 점수 × 10% |
| SC-U-07 | `test_off_by_three_or_more_scores_zero` | ±3 이상 오차 → 0점 |
| SC-U-08 | `test_fastest_lap_correct_adds_5` | 패스티스트 랩 정확 → +5점 |
| SC-U-09 | `test_fastest_lap_wrong_adds_zero` | 패스티스트 랩 오답 → +0점 |
| SC-U-10 | `test_top5_bonus_all_exact_adds_10` | P1~P5 전원 정확 → +10점 |
| SC-U-11 | `test_top5_bonus_not_triggered_when_any_miss` | P1~P5 중 하나라도 오차 → TOP5 보너스 없음 |
| SC-U-12 | `test_perfect_bonus_p1_to_p10_all_exact_adds_20` | P1~P10 전원 정확 → +20점 |
| SC-U-13 | `test_perfect_and_top5_bonus_cumulative` | P1~P10 전원 정확 → TOP5+퍼펙트 = +30점 합산 |
| SC-U-14 | `test_dns_prediction_scores_zero_no_penalty` | DNS(미제출) → 0점, 패널티 없음 |
| SC-U-15 | `test_score_breakdown_contains_per_position_detail` | breakdown JSON에 위치별 점수 상세 포함 |
| SC-U-16 | `test_off_by_one_at_boundary_p1_predicted_p2_actual` | P1 예측 / P2 실제 → 18 × 35% |
| SC-U-17 | `test_full_perfect_prediction_total_score` | 전체 정확 예측 + 패스티스트 + 보너스 합산 총점 |

### League 서비스 (`tests/unit/domain/test_league_service.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| LG-U-01 | `test_generate_invite_code_format` | 초대 코드 형식 `FC-XXXX-XXXX` 준수 |
| LG-U-02 | `test_generate_invite_code_is_unique` | 여러 번 생성 시 충돌 없음 |
| LG-U-03 | `test_validate_join_new_member_succeeds` | 미가입 유저 참가 → 검증 통과 |
| LG-U-04 | `test_validate_join_existing_member_raises_conflict` | 이미 가입한 유저 재참가 → 예외 발생 (409 근거) |

---

## Application 레이어 — 유스케이스 단위 테스트 (FakeRepository 사용)

### User 유스케이스 (`tests/unit/application/test_user_use_cases.py`)

S-01 소셜 로그인 & 온보딩에 대응

| # | 테스트명 | 검증 내용 |
|---|---|---|
| US-A-01 | `test_get_or_create_user_new_user_creates_and_returns` | 신규 유저 → 생성 후 반환, nickname 미설정 상태 |
| US-A-02 | `test_get_or_create_user_existing_user_returns_without_create` | 기존 유저 → 생성 없이 반환 |
| US-A-03 | `test_update_profile_nickname_succeeds` | 닉네임 설정 → 저장 후 반환 |
| US-A-04 | `test_update_profile_duplicate_nickname_raises_error` | 중복 닉네임 설정 → 예외 발생 |
| US-A-05 | `test_update_profile_favorite_driver_optional_succeeds` | 응원 드라이버 설정(선택) → 정상 저장 |

### GrandPrix 유스케이스 (`tests/unit/application/test_grand_prix_use_cases.py`)

S-02, S-03, S-04에 대응

| # | 테스트명 | 검증 내용 |
|---|---|---|
| GP-A-01 | `test_get_season_calendar_returns_all_gps_in_order` | 시즌 전체 GP 목록 라운드 순 반환 |
| GP-A-02 | `test_get_grand_prix_detail_returns_gp_with_drivers` | GP 상세 조회 → GP 정보 + 드라이버 목록 포함 |
| GP-A-03 | `test_get_grand_prix_detail_not_found_raises_error` | 존재하지 않는 GP 조회 → 예외 발생 (404 근거) |

### Prediction 유스케이스 (`tests/unit/application/test_prediction_use_cases.py`)

S-06, S-07에 대응

| # | 테스트명 | 검증 내용 |
|---|---|---|
| PD-A-01 | `test_submit_prediction_open_gp_before_close_succeeds` | OPEN + 마감 전 제출 → 저장, submitted_at 기록 |
| PD-A-02 | `test_submit_prediction_after_close_at_raises_error` | 마감 후 제출 → 422 예외 |
| PD-A-03 | `test_submit_prediction_duplicate_raises_conflict` | 예측이 이미 존재 시 재제출 → 409 예외 |
| PD-A-04 | `test_submit_prediction_incomplete_ranking_raises_error` | 20명 미배치 → 422 예외 |
| PD-A-05 | `test_update_prediction_before_close_at_succeeds` | 마감 전 수정 → 저장, submitted_at 갱신 |
| PD-A-06 | `test_update_prediction_after_close_at_raises_error` | 마감 후 수정 → 422 예외 |
| PD-A-07 | `test_update_prediction_not_submitted_yet_raises_error` | 기존 예측 없이 수정 → 404 예외 |
| PD-A-08 | `test_get_my_prediction_returns_submission` | 제출된 예측 조회 → 예측 내용 반환 |
| PD-A-09 | `test_get_my_prediction_not_found_returns_none` | 미제출 시 예측 조회 → None(404 근거) |
| PD-A-10 | `test_get_league_predictions_returns_all_members` | 리그 멤버별 예측 조회 → 전체 멤버 목록 반환 |
| PD-A-11 | `test_get_league_predictions_dns_member_included` | 미제출 멤버도 DNS 상태로 포함 |

### Score 유스케이스 (`tests/unit/application/test_score_use_cases.py`)

S-14, S-08에 대응

| # | 테스트명 | 검증 내용 |
|---|---|---|
| SC-A-01 | `test_calculate_gp_scores_creates_score_for_all_submitters` | 결과 입력 → 제출자 전원 점수 계산 |
| SC-A-02 | `test_calculate_gp_scores_dns_for_non_submitters` | 미제출 유저 → DNS 상태, 0점 |
| SC-A-03 | `test_calculate_gp_scores_duplicate_result_raises_conflict` | 이미 결과 있는 GP 재입력 → 409 예외 |
| SC-A-04 | `test_calculate_gp_scores_admin_only_raises_if_not_admin` | 관리자 아닌 유저 결과 입력 → 403 예외 |
| SC-A-05 | `test_get_gp_scores_returns_sorted_by_points_desc` | GP별 점수 조회 → 점수 내림차순 정렬 |
| SC-A-06 | `test_get_gp_scores_tiebreak_by_submitted_at` | 동점 → submitted_at 빠른 유저가 상위 |
| SC-A-07 | `test_get_season_scores_accumulates_across_rounds` | 시즌 누적 점수 → 라운드별 합산 |
| SC-A-08 | `test_get_my_season_score_returns_rank_and_total` | 내 시즌 점수 → 글로벌 순위 + 총점 반환 |

### League 유스케이스 (`tests/unit/application/test_league_use_cases.py`)

S-09, S-10, S-11에 대응

| # | 테스트명 | 검증 내용 |
|---|---|---|
| LG-A-01 | `test_create_league_returns_league_with_invite_code` | 리그 생성 → invite_code 포함 반환 |
| LG-A-02 | `test_create_league_creator_is_owner_and_member` | 생성자 → owner + 자동 멤버 등록 |
| LG-A-03 | `test_join_league_by_valid_code_succeeds` | 유효한 초대 코드 → 리그 참가 성공 |
| LG-A-04 | `test_join_league_invalid_code_raises_not_found` | 존재하지 않는 초대 코드 → 404 예외 |
| LG-A-05 | `test_join_league_already_member_raises_conflict` | 이미 가입한 리그 재참가 → 409 예외 |
| LG-A-06 | `test_get_my_leagues_returns_only_joined_leagues` | 내 리그 목록 → 가입한 리그만 반환 |
| LG-A-07 | `test_get_league_detail_returns_members` | 리그 상세 → 멤버 목록 포함 |
| LG-A-08 | `test_get_league_leaderboard_sorted_by_season_points` | 리그 리더보드 → 시즌 누적 점수 내림차순 |
| LG-A-09 | `test_get_league_round_scores_returns_matrix` | 라운드별 점수 → 멤버 × 라운드 매트릭스 |
| LG-A-10 | `test_non_member_cannot_view_private_league` | 비공개 리그 비멤버 조회 → 403 예외 |

---

## Integration 레이어 — Repository 통합 테스트

### User Repository (`tests/integration/test_user_repository.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| US-I-01 | `test_save_and_get_by_id` | 유저 저장 후 id로 조회 |
| US-I-02 | `test_get_by_email_returns_user` | email로 조회 |
| US-I-03 | `test_get_by_email_not_found_returns_none` | 없는 email → None |
| US-I-04 | `test_save_updates_existing_user` | 저장 후 nickname 업데이트 → 반영 |

### GrandPrix Repository (`tests/integration/test_grand_prix_repository.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| GP-I-01 | `test_get_season_calendar_returns_all` | 시즌 기준 전체 GP 반환 |
| GP-I-02 | `test_get_by_id_returns_gp_with_drivers` | GP 조회 → drivers 목록 포함 |
| GP-I-03 | `test_get_by_id_not_found_returns_none` | 없는 id → None |

### Prediction Repository (`tests/integration/test_prediction_repository.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| PD-I-01 | `test_save_and_get_by_user_and_gp` | 예측 저장 후 (user_id, gp_id)로 조회 |
| PD-I-02 | `test_get_by_league_returns_all_members` | 리그 멤버 예측 조회 → 전체 반환 |
| PD-I-03 | `test_save_updates_existing_prediction` | 예측 수정 후 재조회 → 변경 반영 |

### Score Repository (`tests/integration/test_score_repository.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| SC-I-01 | `test_save_and_get_by_user_and_gp` | 점수 저장 후 조회 |
| SC-I-02 | `test_get_gp_scores_sorted_by_points` | GP별 점수 목록 내림차순 정렬 |
| SC-I-03 | `test_get_season_scores_accumulates` | 시즌 누적 집계 |

### League Repository (`tests/integration/test_league_repository.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| LG-I-01 | `test_save_league_and_get_by_id` | 리그 저장 후 id 조회 |
| LG-I-02 | `test_get_by_invite_code_returns_league` | 초대 코드로 리그 조회 |
| LG-I-03 | `test_get_by_invite_code_not_found_returns_none` | 없는 초대 코드 → None |
| LG-I-04 | `test_add_member_and_get_members` | 멤버 추가 후 목록 조회 |
| LG-I-05 | `test_get_my_leagues_returns_joined_only` | 가입한 리그만 반환 |

### Global Leaderboard (`tests/integration/test_leaderboard.py`)

| # | 테스트명 | 검증 내용 |
|---|---|---|
| LB-I-01 | `test_leaderboard_returns_all_users_sorted` | 전체 유저 점수 내림차순 반환 |
| LB-I-02 | `test_leaderboard_pagination_works` | page/per_page 파라미터 동작 |
| LB-I-03 | `test_my_rank_is_correct` | 내 글로벌 순위 정확성 |
| LB-I-04 | `test_tiebreak_by_submitted_at` | 동점 → submitted_at 빠른 유저가 상위 |

---

## API 레이어 — HTTP 엔드포인트 테스트

### S-01. 소셜 로그인 & 온보딩

| # | 테스트명 | Method + Path | 예상 응답 |
|---|---|---|---|
| S01-A-01 | `test_get_me_existing_user_returns_200` | GET /users/me | 200 + 유저 정보 |
| S01-A-02 | `test_get_me_new_user_returns_404` | GET /users/me | 404 (온보딩 트리거) |
| S01-A-03 | `test_patch_me_set_nickname_returns_200` | PATCH /users/me | 200 + 업데이트된 유저 |
| S01-A-04 | `test_patch_me_duplicate_nickname_returns_409` | PATCH /users/me | 409 |
| S01-A-05 | `test_patch_me_set_favorite_driver_returns_200` | PATCH /users/me | 200 |
| S01-A-06 | `test_get_me_unauthenticated_returns_401` | GET /users/me | 401 |

### S-02. 메인 대시보드 조회

| # | 테스트명 | Method + Path | 예상 응답 |
|---|---|---|---|
| S02-A-01 | `test_get_grand_prix_list_returns_season_calendar` | GET /grand-prix | 200 + GP 목록 |
| S02-A-02 | `test_get_my_prediction_returns_prediction` | GET /grand-prix/{id}/predictions/me | 200 |
| S02-A-03 | `test_get_my_leagues_returns_list` | GET /leagues | 200 + 리그 목록 |
| S02-A-04 | `test_get_season_score_me_returns_rank_and_points` | GET /scores/season/me | 200 |

### S-06. 예측 제출

| # | 테스트명 | Method + Path | 예상 응답 |
|---|---|---|---|
| S06-A-01 | `test_post_prediction_open_gp_returns_201` | POST /grand-prix/{id}/predictions | 201 |
| S06-A-02 | `test_post_prediction_after_close_at_returns_422` | POST /grand-prix/{id}/predictions | 422 |
| S06-A-03 | `test_post_prediction_incomplete_ranking_returns_422` | POST /grand-prix/{id}/predictions | 422 |
| S06-A-04 | `test_post_prediction_duplicate_driver_returns_422` | POST /grand-prix/{id}/predictions | 422 |
| S06-A-05 | `test_post_prediction_duplicate_submission_returns_409` | POST /grand-prix/{id}/predictions | 409 |

### S-07. 예측 수정

| # | 테스트명 | Method + Path | 예상 응답 |
|---|---|---|---|
| S07-A-01 | `test_put_prediction_before_close_at_returns_200` | PUT /grand-prix/{id}/predictions | 200 |
| S07-A-02 | `test_put_prediction_after_close_at_returns_422` | PUT /grand-prix/{id}/predictions | 422 |
| S07-A-03 | `test_put_prediction_not_found_returns_404` | PUT /grand-prix/{id}/predictions | 404 |

### S-09. 리그 생성

| # | 테스트명 | Method + Path | 예상 응답 |
|---|---|---|---|
| S09-A-01 | `test_post_leagues_returns_201_with_invite_code` | POST /leagues | 201 + invite_code |
| S09-A-02 | `test_post_leagues_unauthenticated_returns_401` | POST /leagues | 401 |

### S-10. 초대 코드로 리그 참가

| # | 테스트명 | Method + Path | 예상 응답 |
|---|---|---|---|
| S10-A-01 | `test_post_leagues_join_valid_code_returns_200` | POST /leagues/join | 200 + league_id |
| S10-A-02 | `test_post_leagues_join_invalid_code_returns_404` | POST /leagues/join | 404 |
| S10-A-03 | `test_post_leagues_join_already_member_returns_409` | POST /leagues/join | 409 |

### S-11. 리그 상세 조회

| # | 테스트명 | Method + Path | 예상 응답 |
|---|---|---|---|
| S11-A-01 | `test_get_league_detail_returns_members` | GET /leagues/{id} | 200 + 멤버 목록 |
| S11-A-02 | `test_get_league_leaderboard_returns_sorted_scores` | GET /leagues/{id}/leaderboard | 200 |
| S11-A-03 | `test_get_league_rounds_returns_matrix` | GET /leagues/{id}/rounds | 200 |
| S11-A-04 | `test_get_league_non_member_private_returns_403` | GET /leagues/{id} | 403 |

### S-12. 글로벌 리더보드

| # | 테스트명 | Method + Path | 예상 응답 |
|---|---|---|---|
| S12-A-01 | `test_get_leaderboard_returns_paginated_list` | GET /leaderboard | 200 + 페이지네이션 |
| S12-A-02 | `test_get_leaderboard_default_page_size` | GET /leaderboard | 200, per_page 기본값 |

### S-14. 레이스 결과 입력 (Admin)

| # | 테스트명 | Method + Path | 예상 응답 |
|---|---|---|---|
| S14-A-01 | `test_post_admin_results_by_admin_returns_201` | POST /admin/grand-prix/{id}/results | 201 |
| S14-A-02 | `test_post_admin_results_by_non_admin_returns_403` | POST /admin/grand-prix/{id}/results | 403 |
| S14-A-03 | `test_post_admin_results_duplicate_returns_409` | POST /admin/grand-prix/{id}/results | 409 |
| S14-A-04 | `test_post_admin_results_triggers_score_calculation` | POST /admin/grand-prix/{id}/results | 점수 자동 계산 확인 |

---

## 테스트 우선순위

구현 순서(Milestone)에 맞춰 아래 순으로 작성한다.

```text
1. Domain 단위 테스트 (M1~M5 각 첫 커밋)
   ├── test_user_entity.py
   ├── test_grand_prix_entity.py
   ├── test_prediction_entity.py
   ├── test_score_entity.py
   ├── test_league_entity.py
   ├── test_prediction_service.py
   ├── test_score_calculation.py   ← 가장 촘촘하게
   └── test_league_service.py

2. Application 유스케이스 테스트 (FakeRepository)
   ├── test_prediction_use_cases.py
   ├── test_score_use_cases.py
   └── test_league_use_cases.py

3. Repository 통합 테스트 (실 DB)

4. API 엔드포인트 테스트
```

> **핵심**: Score 계산(SC-U-01~SC-U-17)은 비즈니스의 핵심이므로 가장 먼저, 가장 꼼꼼하게 작성한다.

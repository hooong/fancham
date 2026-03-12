# Fancham ERD

## 다이어그램

```mermaid
erDiagram
    users {
        uuid id PK
        string email UK
        string nickname UK
        string avatar_url
        string favorite_driver
        string favorite_team
        enum role "USER|ADMIN"
        timestamp created_at
    }

    drivers {
        uuid id PK
        int season
        string name
        string code "VER, HAM..."
        string team
        int number
    }

    grand_prix {
        uuid id PK
        int season
        int round
        string name
        string circuit
        timestamp race_start_at
        timestamp predict_close_at "race_start_at - 1h"
        enum status "UPCOMING|OPEN|CLOSED|COMPLETED|POSTPONED"
        timestamp created_at
    }

    predictions {
        uuid id PK
        uuid user_id FK
        uuid grand_prix_id FK
        jsonb rank_prediction "[{position, driver_id}, ...]"
        uuid fastest_lap_driver_id FK
        timestamp submitted_at
    }

    race_results {
        uuid id PK
        uuid grand_prix_id FK "UNIQUE"
        jsonb final_ranking "[{position, driver_id, fastest_lap}, ...]"
        timestamp published_at
    }

    scores {
        uuid id PK
        uuid user_id FK
        uuid grand_prix_id FK
        float points
        jsonb breakdown "{position_points, fl_bonus, top5_bonus, perfect_bonus}"
        enum status "DNS|DNF|SCORED"
    }

    leagues {
        uuid id PK
        string name
        uuid owner_id FK
        string invite_code UK "FC-XXXX-XXXX"
        bool is_public
        int season
        timestamp created_at
    }

    league_members {
        uuid league_id FK
        uuid user_id FK
        timestamp joined_at
    }

    users ||--o{ predictions : "submits"
    grand_prix ||--o{ predictions : "has"
    drivers ||--o{ predictions : "fastest_lap"
    grand_prix ||--o| race_results : "has result"
    users ||--o{ scores : "earns"
    grand_prix ||--o{ scores : "generates"
    users ||--o{ leagues : "owns"
    leagues ||--o{ league_members : "has"
    users ||--o{ league_members : "joins"
```

## 테이블 정의

### users

| 컬럼 | 타입 | 제약 | 설명 |
|---|---|---|---|
| id | UUID | PK | Supabase Auth UID와 동일 |
| email | VARCHAR | UNIQUE, NOT NULL | |
| nickname | VARCHAR | UNIQUE, NOT NULL | |
| avatar_url | VARCHAR | nullable | |
| favorite_driver | VARCHAR | nullable | 응원 드라이버 코드 (VER 등) |
| favorite_team | VARCHAR | nullable | 응원 팀명 |
| role | ENUM | NOT NULL, DEFAULT 'USER' | USER \| ADMIN |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT now() | |

### drivers

| 컬럼 | 타입 | 제약 | 설명 |
|---|---|---|---|
| id | UUID | PK | |
| season | INT | NOT NULL | 연도 (2025 등) |
| name | VARCHAR | NOT NULL | 풀네임 |
| code | VARCHAR(3) | NOT NULL | VER, HAM 등. (season, code) UNIQUE |
| team | VARCHAR | NOT NULL | |
| number | INT | NOT NULL | 레이싱 번호 |

### grand_prix

| 컬럼 | 타입 | 제약 | 설명 |
|---|---|---|---|
| id | UUID | PK | |
| season | INT | NOT NULL | |
| round | INT | NOT NULL | 시즌 내 라운드 번호. (season, round) UNIQUE |
| name | VARCHAR | NOT NULL | 그랑프리 이름 |
| circuit | VARCHAR | NOT NULL | 서킷 이름 |
| race_start_at | TIMESTAMPTZ | NOT NULL | 레이스 시작 시각 |
| predict_close_at | TIMESTAMPTZ | NOT NULL | 예측 마감 시각 (= race_start_at - 1h) |
| status | ENUM | NOT NULL, DEFAULT 'UPCOMING' | UPCOMING \| OPEN \| CLOSED \| COMPLETED \| POSTPONED |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT now() | |

### predictions

| 컬럼 | 타입 | 제약 | 설명 |
|---|---|---|---|
| id | UUID | PK | |
| user_id | UUID | FK → users, NOT NULL | |
| grand_prix_id | UUID | FK → grand_prix, NOT NULL | (user_id, grand_prix_id) UNIQUE |
| rank_prediction | JSONB | NOT NULL | `[{"position": 1, "driver_id": "uuid"}, ...]` 1~20위 전체 |
| fastest_lap_driver_id | UUID | FK → drivers, nullable | |
| submitted_at | TIMESTAMPTZ | NOT NULL | 동점자 tiebreaker 기준 |

### race_results

| 컬럼 | 타입 | 제약 | 설명 |
|---|---|---|---|
| id | UUID | PK | |
| grand_prix_id | UUID | FK → grand_prix, UNIQUE | GP당 결과 1개 |
| final_ranking | JSONB | NOT NULL | `[{"position": 1, "driver_id": "uuid", "fastest_lap": true}, ...]` |
| published_at | TIMESTAMPTZ | NOT NULL | 결과 공개 시각 |

### scores

| 컬럼 | 타입 | 제약 | 설명 |
|---|---|---|---|
| id | UUID | PK | |
| user_id | UUID | FK → users, NOT NULL | (user_id, grand_prix_id) UNIQUE |
| grand_prix_id | UUID | FK → grand_prix, NOT NULL | |
| points | FLOAT | NOT NULL, DEFAULT 0 | 해당 GP 획득 점수 |
| breakdown | JSONB | NOT NULL | `{"position_points": 42.5, "fl_bonus": 5, "top5_bonus": 10, "perfect_bonus": 0}` |
| status | ENUM | NOT NULL | DNS \| DNF \| SCORED |

### leagues

| 컬럼 | 타입 | 제약 | 설명 |
|---|---|---|---|
| id | UUID | PK | |
| name | VARCHAR | NOT NULL | |
| owner_id | UUID | FK → users, NOT NULL | 리그 생성자 |
| invite_code | VARCHAR | UNIQUE, NOT NULL | FC-XXXX-XXXX 형식 |
| is_public | BOOLEAN | NOT NULL, DEFAULT false | |
| season | INT | NOT NULL | |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT now() | |

### league_members

| 컬럼 | 타입 | 제약 | 설명 |
|---|---|---|---|
| league_id | UUID | FK → leagues, NOT NULL | (league_id, user_id) PK |
| user_id | UUID | FK → users, NOT NULL | |
| joined_at | TIMESTAMPTZ | NOT NULL, DEFAULT now() | |

## 주요 설계 결정

### JSONB 사용 컬럼
- `predictions.rank_prediction`: 20개 포지션 예측을 JSONB로 저장. 포지션 순서대로 배열 삽입/조회가 주 use case이며, 포지션별 개별 쿼리가 없으므로 별도 테이블 대비 단순함.
- `race_results.final_ranking`: 동일 이유. 결과 입력·조회 단위가 항상 GP 전체.
- `scores.breakdown`: 점수 상세 내역 (디버깅, 상세 화면용). 개별 항목 집계 쿼리 없음.

### Unique Constraints 요약
| 테이블 | Unique |
|---|---|
| users | email, nickname |
| drivers | (season, code) |
| grand_prix | (season, round) |
| predictions | (user_id, grand_prix_id) |
| race_results | grand_prix_id |
| scores | (user_id, grand_prix_id) |
| leagues | invite_code |
| league_members | (league_id, user_id) — 복합 PK |

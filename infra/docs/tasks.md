# Infra 작업 계획

Terraform 기반 AWS 인프라. 개발 초기는 무료 서비스로 운영하고, AWS 전환 시 Terraform으로 프로비저닝한다.

---

## Milestone 0 — 개발 환경 (무료 서비스)

코드 없이 각 서비스 계정을 설정하는 단계. Terraform 미사용.

### `docs: add dev environment setup guide`
- `infra/docs/dev-setup.md` 작성
- 아래 서비스 계정 생성 및 설정 방법 정리:
  - **Neon.tech** — PostgreSQL DB 생성, Connection string 발급
  - **Upstash** — Redis DB 생성, Redis URL 발급
  - **Supabase** — 프로젝트 생성, Google/Kakao OAuth 설정, Service Key 발급
  - **Vercel** — Next.js 프로젝트 연결, 환경변수 설정
  - **Railway 또는 Render** — FastAPI 배포 설정

---

## Milestone 1 — Terraform 프로젝트 초기화

### `chore: initialize terraform project structure`
- `infra/terraform/` 디렉터리 구조 생성:
  ```
  terraform/
  ├── modules/
  │   ├── networking/
  │   ├── compute/
  │   ├── database/
  │   ├── cache/
  │   └── cdn/
  └── environments/
      ├── staging/
      └── production/
  ```
- `infra/terraform/environments/staging/main.tf` — provider 설정 (AWS)
- `infra/terraform/environments/staging/versions.tf` — Terraform, provider 버전 고정
- `infra/terraform/environments/staging/backend.tf` — S3 remote state 설정
- `infra/terraform/environments/production/` — staging 동일 구조 복사

### `chore: add terraform variables and outputs skeleton`
- 각 environment에 `variables.tf`, `outputs.tf` 추가
- 공통 변수 정의: `project`, `env`, `region`, `aws_account_id`

---

## Milestone 2 — 네트워킹 모듈

### `feat(infra): add networking module`
- `modules/networking/main.tf`
  - VPC (CIDR: 10.0.0.0/16)
  - Public subnet × 2 (AZ 분산) — ALB용
  - Private subnet × 2 (AZ 분산) — ECS, RDS, ElastiCache용
  - Internet Gateway, NAT Gateway
  - Route table 설정
- `modules/networking/variables.tf`, `outputs.tf`

### `feat(infra): apply networking module to staging`
- `environments/staging/main.tf`에 networking 모듈 연결
- `terraform plan` 결과 검증

---

## Milestone 3 — 데이터베이스 모듈

### `feat(infra): add database module`
- `modules/database/main.tf`
  - RDS PostgreSQL (엔진: postgres 16)
  - 인스턴스: `db.t3.micro` (staging), `db.t3.small` (production)
  - Multi-AZ: staging=false, production=true
  - Storage: gp3, 20GB (autoscaling 최대 100GB)
  - Parameter group, Subnet group, Security group
  - 자동 백업: 7일 보존
- `modules/database/variables.tf`, `outputs.tf`
  - output: `endpoint`, `port`, `db_name`

### `feat(infra): apply database module to staging`
- staging 환경에 database 모듈 연결
- DB password는 AWS Secrets Manager에서 관리

---

## Milestone 4 — 캐시 모듈

### `feat(infra): add cache module`
- `modules/cache/main.tf`
  - ElastiCache Redis (엔진: redis 7.x)
  - 노드 타입: `cache.t3.micro` (staging), `cache.t3.small` (production)
  - 클러스터 모드: 단일 노드 (staging), 단일 노드 (production MVP)
  - Subnet group, Security group
- `modules/cache/variables.tf`, `outputs.tf`
  - output: `endpoint`, `port`

### `feat(infra): apply cache module to staging`
- staging 환경에 cache 모듈 연결

---

## Milestone 5 — 컴퓨트 모듈 (FastAPI)

### `feat(infra): add ecr repository`
- `modules/compute/ecr.tf`
  - ECR 리포지토리 생성 (fancham-api)
  - 이미지 스캔 활성화
  - lifecycle policy: 최근 10개 이미지만 보존

### `feat(infra): add ecs cluster and task definition`
- `modules/compute/ecs.tf`
  - ECS Cluster (Fargate)
  - Task Definition
    - CPU: 256 (staging), 512 (production)
    - Memory: 512MB (staging), 1024MB (production)
    - 환경변수는 Secrets Manager/Parameter Store에서 주입
  - CloudWatch Log Group

### `feat(infra): add alb and ecs service`
- `modules/compute/alb.tf`
  - Application Load Balancer (public subnet)
  - Target Group (port 8000)
  - Listener (HTTP:80 → HTTPS:443 redirect, HTTPS:443 → TG)
  - ACM 인증서 연결
- `modules/compute/service.tf`
  - ECS Service (desired count: 1 for staging, 2 for production)
  - Auto Scaling (CPU 70% 기준)
  - Security group: ALB → ECS (8000 포트)

### `feat(infra): apply compute module to staging`
- staging 환경에 compute 모듈 연결

---

## Milestone 6 — CDN 모듈 (선택)

> Next.js는 Vercel 유지를 기본으로 한다. CloudFront가 필요할 경우 이 Milestone 진행.

### `feat(infra): add cdn module for static assets`
- `modules/cdn/main.tf`
  - S3 버킷 (정적 에셋: 이미지, 아바타 등)
  - CloudFront Distribution
    - Origin: S3
    - Cache behavior 설정
    - ACM 인증서 (us-east-1)
  - Bucket policy (CloudFront OAC)

---

## Milestone 7 — Production 환경 적용

### `feat(infra): apply all modules to production`
- production 환경에 전체 모듈 연결
- staging 대비 변경 사항:
  - RDS Multi-AZ 활성화
  - ECS desired count: 2
  - 더 큰 인스턴스 타입
- `terraform plan` 검토 후 `terraform apply`

### `chore: add github actions workflow for terraform`
- `.github/workflows/terraform.yml`
  - PR: `terraform plan` 결과를 PR 코멘트로 출력
  - main 머지: staging 자동 `terraform apply`
  - production은 수동 승인 후 apply

---

## 작업 순서 요약

```
M0 (개발 환경 설정)
  ↓
M1 (Terraform 초기화)  ← AWS 전환 결정 시점
  ↓
M2 (네트워킹) → M3 (DB) → M4 (캐시) → M5 (컴퓨트)
  ↓
M6 (CDN, 선택)
  ↓
M7 (Production 적용)
```

**M0은 MVP 개발 시작 전 즉시 진행. M1 이후는 AWS 전환을 결정한 시점에 진행한다.**

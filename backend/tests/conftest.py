import os

# app 임포트 전에 환경변수 주입 (테스트 환경용)
os.environ.setdefault("DATABASE_URL", "postgresql+asyncpg://test:test@localhost:5432/fancham_test")
os.environ.setdefault("REDIS_URL", "redis://localhost:6379/1")
os.environ.setdefault("SUPABASE_URL", "https://test.supabase.co")
os.environ.setdefault("SUPABASE_SERVICE_KEY", "test-service-key")

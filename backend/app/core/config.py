from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    database_url: str
    redis_url: str
    supabase_url: str
    supabase_service_key: str
    debug: bool = False

    cors_origins: list[str] = ["http://localhost:3000"]


settings = Settings()

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    environment: str = "development"
    cors_origins: list[str] = ["http://localhost:3000"]
    database_url: str = "sqlite:///./signalix.db"
    redis_url: str = "redis://localhost:6379/0"

    fmp_api_key: str | None = None
    alpha_vantage_api_key: str | None = None
    news_api_key: str | None = None
    fred_api_key: str | None = None
    openai_api_key: str | None = None


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

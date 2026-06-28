import os
from typing import List, Optional
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import AnyHttpUrl, validator

class Settings(BaseSettings):
    PROJECT_NAME: str = "AutoApply API"
    API_V1_STR: str = "/api/v1"
    
    # Environment
    ENVIRONMENT: str = "development"
    
    # JWT Auth Configuration
    SECRET_KEY: str = "your_super_secret_jwt_key_here_change_in_production"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    ALGORITHM: str = "HS256"
    
    # Database Configuration
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres_secure_password@localhost:5432/autoapply"
    
    # Redis & Celery Configuration
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # Supabase Configuration
    SUPABASE_URL: str = "https://your-project-id.supabase.co"
    SUPABASE_ANON_KEY: str = "your-supabase-anon-key-here"
    SUPABASE_JWT_SECRET: str = "your-supabase-jwt-secret-here"
    
    # AI API Keys (Optional at start)
    OPENAI_API_KEY: Optional[str] = None
    ANTHROPIC_API_KEY: Optional[str] = None
    
    # CORS Origins (Allow all for development, restrict in production)
    BACKEND_CORS_ORIGINS: List[str] = ["*"]

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore"
    )

settings = Settings()

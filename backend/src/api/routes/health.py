from datetime import datetime
from fastapi import APIRouter, Request
from pydantic import BaseModel
from src.core.config import settings

router = APIRouter()

class HealthResponse(BaseModel):
    status: str
    version: str
    timestamp: datetime
    environment: str

@router.get("/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse(status="healthy", version=settings.VERSION, timestamp=datetime.utcnow(), environment=settings.ENVIRONMENT)

@router.get("/health/live")
async def liveness():
    return {"status": "alive"}

@router.get("/health/ready")
async def readiness():
    return {"status": "ready", "components": {"database": "healthy", "redis": "healthy", "kafka": "healthy"}}

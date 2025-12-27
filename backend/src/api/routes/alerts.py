from datetime import datetime
from typing import Optional
from uuid import UUID, uuid4
from fastapi import APIRouter, Query, status
from pydantic import BaseModel, Field

router = APIRouter()

class AlertResponse(BaseModel):
    id: UUID
    vehicle_id: UUID
    alert_type: str
    severity: str
    title: str
    message: str
    status: str = "active"
    created_at: datetime
    acknowledged_at: Optional[datetime] = None
    resolved_at: Optional[datetime] = None

class AlertListResponse(BaseModel):
    items: list[AlertResponse]
    total: int
    page: int
    page_size: int

@router.get("", response_model=AlertListResponse)
async def list_alerts(page: int = Query(1, ge=1), page_size: int = Query(20, ge=1, le=100), severity: Optional[str] = None):
    alerts = [AlertResponse(id=uuid4(), vehicle_id=uuid4(), alert_type="anomaly", severity="high", title="Battery Temperature Warning", message="Battery temperature exceeds normal range", created_at=datetime.utcnow()) for _ in range(min(page_size, 5))]
    return AlertListResponse(items=alerts, total=45, page=page, page_size=page_size)

@router.get("/stats")
async def get_alert_stats():
    return {"total_active": 45, "by_severity": {"critical": 2, "high": 8, "medium": 20, "low": 10, "info": 5}, "avg_resolution_time_hours": 2.5}

@router.post("/{alert_id}/acknowledge")
async def acknowledge_alert(alert_id: UUID):
    return {"status": "acknowledged", "alert_id": str(alert_id), "acknowledged_at": datetime.utcnow().isoformat()}

@router.post("/{alert_id}/resolve")
async def resolve_alert(alert_id: UUID):
    return {"status": "resolved", "alert_id": str(alert_id), "resolved_at": datetime.utcnow().isoformat()}

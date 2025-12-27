from datetime import datetime, timedelta
from typing import Optional
from uuid import UUID, uuid4
from fastapi import APIRouter, Query, status
from pydantic import BaseModel

router = APIRouter()

class MaintenanceResponse(BaseModel):
    id: UUID
    vehicle_id: UUID
    maintenance_type: str
    title: str
    status: str = "scheduled"
    scheduled_date: datetime
    estimated_cost: Optional[float] = None
    is_predicted: bool = False
    prediction_confidence: Optional[float] = None
    created_at: datetime

class MaintenanceListResponse(BaseModel):
    items: list[MaintenanceResponse]
    total: int
    page: int
    page_size: int

@router.get("", response_model=MaintenanceListResponse)
async def list_maintenance(page: int = Query(1, ge=1), page_size: int = Query(20, ge=1, le=100)):
    records = [MaintenanceResponse(id=uuid4(), vehicle_id=uuid4(), maintenance_type="predictive", title="Brake Pad Replacement", scheduled_date=datetime.utcnow()+timedelta(days=i*7), estimated_cost=350.0, is_predicted=True, prediction_confidence=0.92, created_at=datetime.utcnow()) for i in range(min(page_size, 5))]
    return MaintenanceListResponse(items=records, total=120, page=page, page_size=page_size)

@router.get("/stats")
async def get_maintenance_stats():
    return {"total_scheduled": 85, "total_overdue": 3, "total_completed_this_month": 42, "total_cost_this_month": 15750.0, "predicted_maintenance": 28, "avg_prediction_accuracy": 0.89}

@router.get("/predictions")
async def get_maintenance_predictions():
    return {"predictions": [{"vehicle_id": str(uuid4()), "component": "brake_pads", "predicted_failure_date": (datetime.utcnow()+timedelta(days=30)).isoformat(), "confidence": 0.92, "estimated_cost": 350.0}], "total_predictions": 28, "model_version": "1.2.0"}

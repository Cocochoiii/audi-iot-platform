from datetime import datetime
from typing import Optional
from uuid import UUID, uuid4
from fastapi import APIRouter, Query, status
from pydantic import BaseModel, Field

router = APIRouter()

class VehicleResponse(BaseModel):
    id: UUID
    vin: str
    make: str = "Audi"
    model: str
    year: int
    status: str = "active"
    health_score: float = 100.0
    total_mileage_km: float = 0.0
    last_latitude: Optional[float] = None
    last_longitude: Optional[float] = None
    firmware_version: Optional[str] = None
    last_telemetry_at: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime

class VehicleListResponse(BaseModel):
    items: list[VehicleResponse]
    total: int
    page: int
    page_size: int
    pages: int

@router.get("", response_model=VehicleListResponse)
async def list_vehicles(page: int = Query(1, ge=1), page_size: int = Query(20, ge=1, le=100)):
    vehicles = [VehicleResponse(id=uuid4(), vin=f"WAUZZZ8V{i}KA{str(i).zfill(6)}", model="e-tron GT", year=2024, health_score=95.0-i, total_mileage_km=15000.0+(i*1000), created_at=datetime.utcnow(), updated_at=datetime.utcnow()) for i in range(min(page_size, 5))]
    return VehicleListResponse(items=vehicles, total=50, page=page, page_size=page_size, pages=3)

@router.get("/stats")
async def get_vehicle_stats():
    return {"total_vehicles": 500, "active_vehicles": 485, "average_health_score": 87.5, "total_mileage_km": 7500000.0, "vehicles_needing_maintenance": 23}

@router.get("/{vehicle_id}", response_model=VehicleResponse)
async def get_vehicle(vehicle_id: UUID):
    return VehicleResponse(id=vehicle_id, vin="WAUZZZ8V5KA123456", model="e-tron GT", year=2024, health_score=92.5, total_mileage_km=25000.0, created_at=datetime.utcnow(), updated_at=datetime.utcnow())

@router.post("", response_model=VehicleResponse, status_code=status.HTTP_201_CREATED)
async def create_vehicle(vin: str, model: str, year: int):
    return VehicleResponse(id=uuid4(), vin=vin, model=model, year=year, created_at=datetime.utcnow(), updated_at=datetime.utcnow())

@router.delete("/{vehicle_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_vehicle(vehicle_id: UUID):
    return None

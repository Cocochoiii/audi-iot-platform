from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from enum import Enum

class VehicleStatus(str, Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    MAINTENANCE = "maintenance"

class VehicleBase(BaseModel):
    vin: str = Field(..., min_length=17, max_length=17)
    make: str = Field(default="Audi")
    model: str
    year: int = Field(..., ge=2000, le=2030)

class VehicleCreate(VehicleBase):
    pass

class VehicleUpdate(BaseModel):
    status: Optional[VehicleStatus] = None
    firmware_version: Optional[str] = None

class VehicleResponse(VehicleBase):
    id: str
    status: VehicleStatus
    health_score: float
    total_mileage_km: float
    last_latitude: Optional[float] = None
    last_longitude: Optional[float] = None
    last_telemetry_at: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

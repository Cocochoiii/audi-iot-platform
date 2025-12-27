from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class TelemetryPointBase(BaseModel):
    vehicle_id: str
    speed_kmh: float = Field(..., ge=0, le=300)
    battery_level: float = Field(..., ge=0, le=100)
    battery_temperature: Optional[float] = None
    motor_temperature: Optional[float] = None
    odometer_km: float = Field(..., ge=0)
    latitude: Optional[float] = Field(None, ge=-90, le=90)
    longitude: Optional[float] = Field(None, ge=-180, le=180)

class TelemetryPointCreate(TelemetryPointBase):
    timestamp: Optional[datetime] = None

class TelemetryPointResponse(TelemetryPointBase):
    id: str
    timestamp: datetime
    created_at: datetime

    class Config:
        from_attributes = True

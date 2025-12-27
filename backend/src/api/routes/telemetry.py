from datetime import datetime, timedelta
from uuid import UUID
from fastapi import APIRouter, Query
from pydantic import BaseModel

router = APIRouter()

class TelemetryPoint(BaseModel):
    timestamp: datetime
    vehicle_id: UUID
    speed_kmh: float
    battery_level: float
    battery_temperature: float
    motor_temperature: float
    odometer_km: float
    latitude: float
    longitude: float

@router.get("/vehicles/{vehicle_id}/latest", response_model=TelemetryPoint)
async def get_latest_telemetry(vehicle_id: UUID):
    return TelemetryPoint(timestamp=datetime.utcnow(), vehicle_id=vehicle_id, speed_kmh=65.5, battery_level=78.2, battery_temperature=28.5, motor_temperature=45.2, odometer_km=25432.1, latitude=48.1351, longitude=11.5820)

@router.get("/vehicles/{vehicle_id}/history")
async def get_telemetry_history(vehicle_id: UUID, start_time: datetime = Query(default_factory=lambda: datetime.utcnow() - timedelta(hours=24)), interval: str = "5min"):
    return {"vehicle_id": str(vehicle_id), "interval": interval, "data_points": 288, "data": [{"timestamp": (start_time + timedelta(minutes=i*5)).isoformat(), "avg_speed": 55.0+(i%20), "avg_battery": 80.0-(i*0.1)} for i in range(50)]}

@router.get("/fleet/summary")
async def get_fleet_telemetry_summary():
    return {"timestamp": datetime.utcnow().isoformat(), "total_vehicles": 500, "vehicles_online": 485, "vehicles_moving": 234, "average_battery_level": 72.5, "total_distance_today_km": 125000.0}

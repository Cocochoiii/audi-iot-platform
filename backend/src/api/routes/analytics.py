from datetime import datetime, timedelta
from fastapi import APIRouter, Query
from pydantic import BaseModel

router = APIRouter()

class FleetAnalytics(BaseModel):
    period: str
    total_vehicles: int
    active_vehicles: int
    total_distance_km: float
    total_energy_kwh: float
    avg_efficiency_km_per_kwh: float
    avg_health_score: float
    alerts_generated: int
    maintenance_completed: int

@router.get("/fleet", response_model=FleetAnalytics)
async def get_fleet_analytics(period: str = Query("24h")):
    return FleetAnalytics(period=period, total_vehicles=500, active_vehicles=485, total_distance_km=125000.0, total_energy_kwh=8500.0, avg_efficiency_km_per_kwh=5.2, avg_health_score=87.5, alerts_generated=45, maintenance_completed=12)

@router.get("/usage-patterns")
async def get_usage_patterns():
    return {"period": "7d", "patterns": [{"hour": h, "avg_vehicles_active": 50+h*10 if 6<=h<=20 else 20, "avg_speed_kmh": 45+h} for h in range(24)]}

@router.get("/costs")
async def get_cost_analysis(period: str = Query("30d")):
    return {"period": period, "total_maintenance_cost": 45000.0, "cost_by_category": {"brakes": 12000.0, "tires": 8500.0, "battery": 15000.0, "electrical": 5500.0, "other": 4000.0}, "cost_per_vehicle_avg": 90.0, "predicted_next_month": 52000.0}

@router.get("/anomalies")
async def get_anomaly_analytics():
    return {"period": "30d", "total_anomalies_detected": 156, "by_type": {"battery_temperature": 45, "motor_performance": 32, "driving_pattern": 28, "sensor_drift": 51}, "accuracy_metrics": {"precision": 0.92, "recall": 0.88, "f1_score": 0.90}}

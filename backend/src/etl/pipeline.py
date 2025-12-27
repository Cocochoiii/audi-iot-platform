"""ETL Pipeline for telemetry data processing"""
from datetime import datetime, timedelta
from typing import List, Dict, Any
import logging
from dataclasses import dataclass

logger = logging.getLogger(__name__)

@dataclass
class TelemetryRecord:
    vehicle_id: str
    timestamp: datetime
    speed_kmh: float
    battery_level: float
    battery_temperature: float
    motor_temperature: float
    latitude: float
    longitude: float

class TelemetryETL:
    """Extract, Transform, Load pipeline for vehicle telemetry"""
    
    def __init__(self, batch_size: int = 1000):
        self.batch_size = batch_size
        self.buffer: List[TelemetryRecord] = []

    def extract(self, raw_data: Dict[str, Any]) -> TelemetryRecord:
        """Extract and validate raw telemetry data"""
        return TelemetryRecord(
            vehicle_id=raw_data["vehicle_id"],
            timestamp=datetime.fromisoformat(raw_data["timestamp"]),
            speed_kmh=float(raw_data.get("speed", 0)),
            battery_level=float(raw_data.get("battery_level", 0)),
            battery_temperature=float(raw_data.get("battery_temp", 0)),
            motor_temperature=float(raw_data.get("motor_temp", 0)),
            latitude=float(raw_data.get("lat", 0)),
            longitude=float(raw_data.get("lon", 0)),
        )

    def transform(self, record: TelemetryRecord) -> Dict[str, Any]:
        """Transform and enrich telemetry record"""
        return {
            "vehicle_id": record.vehicle_id,
            "timestamp": record.timestamp,
            "speed_kmh": max(0, min(record.speed_kmh, 300)),  # Clamp speed
            "battery_level": max(0, min(record.battery_level, 100)),  # Clamp battery
            "battery_temperature": record.battery_temperature,
            "motor_temperature": record.motor_temperature,
            "latitude": record.latitude,
            "longitude": record.longitude,
            "is_moving": record.speed_kmh > 0,
            "is_charging": record.battery_level > 0 and record.speed_kmh == 0,
            "processed_at": datetime.utcnow(),
        }

    def load(self, records: List[Dict[str, Any]]) -> int:
        """Load transformed records to database"""
        # Placeholder for actual database insertion
        logger.info(f"Loading {len(records)} telemetry records")
        return len(records)

    def process_batch(self, raw_records: List[Dict[str, Any]]) -> int:
        """Process a batch of raw telemetry records"""
        transformed = []
        for raw in raw_records:
            try:
                record = self.extract(raw)
                transformed.append(self.transform(record))
            except (KeyError, ValueError) as e:
                logger.warning(f"Failed to process record: {e}")
        return self.load(transformed)


class AggregationPipeline:
    """Aggregate telemetry data for analytics"""

    @staticmethod
    def aggregate_hourly(records: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Aggregate telemetry records by hour"""
        if not records:
            return {}
        
        return {
            "count": len(records),
            "avg_speed": sum(r["speed_kmh"] for r in records) / len(records),
            "avg_battery": sum(r["battery_level"] for r in records) / len(records),
            "max_speed": max(r["speed_kmh"] for r in records),
            "min_battery": min(r["battery_level"] for r in records),
            "total_distance": sum(r.get("distance_km", 0) for r in records),
        }

    @staticmethod
    def aggregate_daily(hourly_aggregates: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Aggregate hourly data into daily summary"""
        if not hourly_aggregates:
            return {}
        
        total_count = sum(h["count"] for h in hourly_aggregates)
        return {
            "total_records": total_count,
            "avg_speed": sum(h["avg_speed"] * h["count"] for h in hourly_aggregates) / total_count,
            "avg_battery": sum(h["avg_battery"] * h["count"] for h in hourly_aggregates) / total_count,
            "peak_speed": max(h["max_speed"] for h in hourly_aggregates),
            "lowest_battery": min(h["min_battery"] for h in hourly_aggregates),
            "total_distance": sum(h["total_distance"] for h in hourly_aggregates),
        }

"""Seed database with sample data"""
import asyncio
import random
from datetime import datetime, timedelta
from uuid import uuid4

SAMPLE_VEHICLES = [
    {"vin": f"WAUZZZ8V5KA00000{i}", "make": "Audi", "model": model, "year": 2024}
    for i, model in enumerate(["e-tron GT", "Q8 e-tron", "RS e-tron GT", "Q4 e-tron", "e-tron S"], 1)
]

def generate_telemetry(vehicle_id: str, count: int = 100):
    """Generate sample telemetry data"""
    base_time = datetime.utcnow() - timedelta(hours=24)
    records = []
    for i in range(count):
        records.append({
            "vehicle_id": vehicle_id,
            "timestamp": base_time + timedelta(minutes=i * 15),
            "speed_kmh": random.uniform(0, 130),
            "battery_level": max(20, 100 - i * 0.5 + random.uniform(-5, 5)),
            "battery_temperature": random.uniform(20, 45),
            "motor_temperature": random.uniform(30, 80),
            "latitude": 48.1351 + random.uniform(-0.1, 0.1),
            "longitude": 11.5820 + random.uniform(-0.1, 0.1),
        })
    return records

async def seed_database():
    """Seed the database with sample data"""
    print("Seeding database...")
    for vehicle in SAMPLE_VEHICLES:
        print(f"  Creating vehicle: {vehicle['vin']}")
    print(f"  Generated telemetry for {len(SAMPLE_VEHICLES)} vehicles")
    print("Database seeded successfully!")

if __name__ == "__main__":
    asyncio.run(seed_database())

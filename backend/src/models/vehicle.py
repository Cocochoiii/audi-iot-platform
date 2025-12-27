from sqlalchemy import Column, String, Integer, Float, DateTime, Enum as SQLEnum
from sqlalchemy.orm import relationship
from datetime import datetime
import enum

from .base import Base

class VehicleStatus(str, enum.Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    MAINTENANCE = "maintenance"

class Vehicle(Base):
    __tablename__ = "vehicles"

    id = Column(String(36), primary_key=True)
    vin = Column(String(17), unique=True, nullable=False, index=True)
    make = Column(String(50), nullable=False, default="Audi")
    model = Column(String(100), nullable=False)
    year = Column(Integer, nullable=False)
    status = Column(SQLEnum(VehicleStatus), default=VehicleStatus.ACTIVE)
    health_score = Column(Float, default=100.0)
    total_mileage_km = Column(Float, default=0.0)
    last_latitude = Column(Float, nullable=True)
    last_longitude = Column(Float, nullable=True)
    firmware_version = Column(String(20), nullable=True)
    last_telemetry_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    telemetry_points = relationship("TelemetryPoint", back_populates="vehicle")
    alerts = relationship("Alert", back_populates="vehicle")
    maintenance_records = relationship("MaintenanceRecord", back_populates="vehicle")

from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from enum import Enum

class AlertSeverity(str, Enum):
    CRITICAL = "critical"
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"
    INFO = "info"

class AlertStatus(str, Enum):
    ACTIVE = "active"
    ACKNOWLEDGED = "acknowledged"
    RESOLVED = "resolved"

class AlertCreate(BaseModel):
    vehicle_id: str
    alert_type: str
    severity: AlertSeverity
    title: str
    message: Optional[str] = None

class AlertResponse(BaseModel):
    id: str
    vehicle_id: str
    alert_type: str
    severity: AlertSeverity
    title: str
    message: Optional[str]
    status: AlertStatus
    created_at: datetime
    acknowledged_at: Optional[datetime]
    resolved_at: Optional[datetime]

    class Config:
        from_attributes = True

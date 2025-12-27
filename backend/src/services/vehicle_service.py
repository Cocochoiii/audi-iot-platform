"""Vehicle business logic service"""
from typing import Optional, List
from uuid import UUID
from datetime import datetime
from sqlalchemy import select, func, and_
from sqlalchemy.ext.asyncio import AsyncSession
from src.core.models import Vehicle, VehicleStatus

class VehicleService:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_all(self, page: int = 1, page_size: int = 20, status: Optional[str] = None, search: Optional[str] = None):
        query = select(Vehicle).where(Vehicle.deleted_at.is_(None))
        
        if status and status != 'all':
            query = query.where(Vehicle.status == VehicleStatus(status))
        if search:
            query = query.where(Vehicle.vin.ilike(f"%{search}%") | Vehicle.model.ilike(f"%{search}%"))
        
        total = await self.session.scalar(select(func.count()).select_from(query.subquery()))
        query = query.offset((page - 1) * page_size).limit(page_size)
        result = await self.session.execute(query)
        
        return {
            "items": result.scalars().all(),
            "total": total,
            "page": page,
            "page_size": page_size,
            "pages": (total + page_size - 1) // page_size
        }

    async def get_by_id(self, vehicle_id: UUID) -> Optional[Vehicle]:
        result = await self.session.execute(
            select(Vehicle).where(and_(Vehicle.id == vehicle_id, Vehicle.deleted_at.is_(None)))
        )
        return result.scalar_one_or_none()

    async def create(self, data: dict) -> Vehicle:
        vehicle = Vehicle(**data)
        self.session.add(vehicle)
        await self.session.flush()
        return vehicle

    async def update(self, vehicle_id: UUID, data: dict) -> Optional[Vehicle]:
        vehicle = await self.get_by_id(vehicle_id)
        if vehicle:
            for key, value in data.items():
                setattr(vehicle, key, value)
            vehicle.updated_at = datetime.utcnow()
            await self.session.flush()
        return vehicle

    async def delete(self, vehicle_id: UUID) -> bool:
        vehicle = await self.get_by_id(vehicle_id)
        if vehicle:
            vehicle.deleted_at = datetime.utcnow()
            await self.session.flush()
            return True
        return False

    async def get_stats(self):
        total = await self.session.scalar(select(func.count(Vehicle.id)).where(Vehicle.deleted_at.is_(None)))
        active = await self.session.scalar(select(func.count(Vehicle.id)).where(
            and_(Vehicle.status == VehicleStatus.ACTIVE, Vehicle.deleted_at.is_(None))
        ))
        avg_health = await self.session.scalar(select(func.avg(Vehicle.health_score)).where(Vehicle.deleted_at.is_(None)))
        total_mileage = await self.session.scalar(select(func.sum(Vehicle.total_mileage_km)).where(Vehicle.deleted_at.is_(None)))
        maintenance = await self.session.scalar(select(func.count(Vehicle.id)).where(
            and_(Vehicle.status == VehicleStatus.MAINTENANCE, Vehicle.deleted_at.is_(None))
        ))
        
        return {
            "total_vehicles": total or 0,
            "active_vehicles": active or 0,
            "average_health_score": round(avg_health or 0, 2),
            "total_mileage_km": round(total_mileage or 0, 2),
            "vehicles_needing_maintenance": maintenance or 0
        }

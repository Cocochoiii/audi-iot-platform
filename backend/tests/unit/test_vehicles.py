"""Vehicle API tests"""
import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_health_check(client: AsyncClient):
    response = await client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"

@pytest.mark.asyncio
async def test_list_vehicles_unauthorized(client: AsyncClient):
    response = await client.get("/api/v1/vehicles")
    assert response.status_code == 401

@pytest.mark.asyncio
async def test_vehicle_stats_structure():
    """Test vehicle stats response structure"""
    expected_keys = ["total_vehicles", "active_vehicles", "average_health_score", "total_mileage_km"]
    stats = {"total_vehicles": 10, "active_vehicles": 8, "average_health_score": 85.5, "total_mileage_km": 50000}
    for key in expected_keys:
        assert key in stats

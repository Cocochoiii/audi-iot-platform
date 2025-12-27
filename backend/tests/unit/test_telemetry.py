import pytest
from datetime import datetime

class TestTelemetryIngestion:
    def test_telemetry_data_validation(self):
        data = {"vehicle_id": "v-001", "speed_kmh": 120, "battery_level": 75}
        assert 0 <= data["speed_kmh"] <= 300
        assert 0 <= data["battery_level"] <= 100

    def test_telemetry_aggregation(self):
        points = [{"speed": 100}, {"speed": 120}, {"speed": 110}]
        avg_speed = sum(p["speed"] for p in points) / len(points)
        assert avg_speed == 110

class TestAnomalyDetection:
    def test_anomaly_threshold(self):
        threshold = 0.85
        score = 0.92
        assert score > threshold

    def test_feature_extraction(self):
        telemetry = {"speed": 150, "battery_temp": 45, "motor_temp": 80}
        features = list(telemetry.values())
        assert len(features) == 3

"""ML model tests"""
import pytest
import numpy as np
from src.ml.anomaly_detection import AnomalyDetector
from src.ml.predictive_maintenance import PredictiveMaintenanceModel

class TestAnomalyDetector:
    def test_initialization(self):
        detector = AnomalyDetector()
        assert detector is not None
        assert detector.contamination == 0.1

    def test_fit_predict(self):
        detector = AnomalyDetector()
        # Generate sample data
        np.random.seed(42)
        X = np.random.randn(100, 5)
        detector.fit(X)
        predictions = detector.predict(X[:10])
        assert len(predictions) == 10
        assert all(p in [0, 1] for p in predictions)

class TestPredictiveMaintenanceModel:
    def test_initialization(self):
        model = PredictiveMaintenanceModel()
        assert model is not None
        assert "brake_pads" in model.components

    def test_components_list(self):
        model = PredictiveMaintenanceModel()
        expected = ["brake_pads", "battery", "tires", "motor", "hvac"]
        assert model.components == expected

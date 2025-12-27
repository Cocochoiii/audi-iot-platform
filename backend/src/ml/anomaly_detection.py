# ML Anomaly Detection Module
import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
import joblib
import logging

logger = logging.getLogger(__name__)

class AnomalyDetector:
    def __init__(self, contamination: float = 0.1, n_estimators: int = 100):
        self.model = IsolationForest(contamination=contamination, n_estimators=n_estimators, random_state=42, n_jobs=-1)
        self.scaler = StandardScaler()
        self.is_fitted = False
        self.feature_names = ["speed", "battery_level", "battery_temp", "motor_temp", "acceleration"]

    def fit(self, X: np.ndarray) -> "AnomalyDetector":
        X_scaled = self.scaler.fit_transform(X)
        self.model.fit(X_scaled)
        self.is_fitted = True
        logger.info(f"Anomaly detector trained on {X.shape[0]} samples")
        return self

    def predict(self, X: np.ndarray) -> np.ndarray:
        if not self.is_fitted:
            raise ValueError("Model not fitted")
        X_scaled = self.scaler.transform(X)
        predictions = self.model.predict(X_scaled)
        return (predictions == -1).astype(int)

    def score_samples(self, X: np.ndarray) -> np.ndarray:
        if not self.is_fitted:
            raise ValueError("Model not fitted")
        X_scaled = self.scaler.transform(X)
        return -self.model.score_samples(X_scaled)

    def save(self, path: str):
        joblib.dump({"model": self.model, "scaler": self.scaler, "features": self.feature_names}, path)
        logger.info(f"Model saved to {path}")

    @classmethod
    def load(cls, path: str) -> "AnomalyDetector":
        data = joblib.load(path)
        detector = cls()
        detector.model = data["model"]
        detector.scaler = data["scaler"]
        detector.feature_names = data["features"]
        detector.is_fitted = True
        return detector

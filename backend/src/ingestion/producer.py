# Kafka Producer for Telemetry Ingestion
import json
import logging
from typing import Any
from confluent_kafka import Producer
from confluent_kafka.serialization import SerializationContext, MessageField
from confluent_kafka.schema_registry import SchemaRegistryClient
from confluent_kafka.schema_registry.avro import AvroSerializer

logger = logging.getLogger(__name__)

class TelemetryProducer:
    def __init__(self, bootstrap_servers: str, schema_registry_url: str):
        self.producer = Producer({
            "bootstrap.servers": bootstrap_servers,
            "linger.ms": 100,
            "batch.size": 16384,
            "compression.type": "lz4",
            "acks": "all",
        })
        self.topic = "vehicle-telemetry"

    def delivery_callback(self, err, msg):
        if err:
            logger.error(f"Message delivery failed: {err}")
        else:
            logger.debug(f"Message delivered to {msg.topic()}[{msg.partition()}]")

    def send(self, vehicle_id: str, telemetry_data: dict[str, Any]):
        key = vehicle_id.encode("utf-8")
        value = json.dumps(telemetry_data).encode("utf-8")
        self.producer.produce(self.topic, key=key, value=value, callback=self.delivery_callback)

    def flush(self):
        self.producer.flush()

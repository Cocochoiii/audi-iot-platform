# Kafka Consumer for Telemetry Processing
import json
import logging
from typing import Callable
from confluent_kafka import Consumer, KafkaError

logger = logging.getLogger(__name__)

class TelemetryConsumer:
    def __init__(self, bootstrap_servers: str, group_id: str, topics: list[str]):
        self.consumer = Consumer({
            "bootstrap.servers": bootstrap_servers,
            "group.id": group_id,
            "auto.offset.reset": "latest",
            "enable.auto.commit": False,
            "max.poll.interval.ms": 300000,
        })
        self.consumer.subscribe(topics)
        self.running = True

    def consume(self, handler: Callable, batch_size: int = 500):
        messages = []
        while self.running:
            msg = self.consumer.poll(1.0)
            if msg is None:
                continue
            if msg.error():
                if msg.error().code() == KafkaError._PARTITION_EOF:
                    continue
                logger.error(f"Consumer error: {msg.error()}")
                continue
            
            messages.append(json.loads(msg.value().decode("utf-8")))
            
            if len(messages) >= batch_size:
                handler(messages)
                self.consumer.commit()
                messages = []

    def stop(self):
        self.running = False
        self.consumer.close()

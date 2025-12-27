import redis.asyncio as redis
from typing import Optional, Any
import json

from .config import settings

class RedisClient:
    def __init__(self):
        self.redis = redis.from_url(
            settings.REDIS_URL,
            encoding="utf-8",
            decode_responses=True
        )

    async def get(self, key: str) -> Optional[str]:
        return await self.redis.get(key)

    async def set(self, key: str, value: Any, ttl: int = None):
        if ttl is None:
            ttl = settings.CACHE_TTL
        if isinstance(value, (dict, list)):
            value = json.dumps(value)
        await self.redis.set(key, value, ex=ttl)

    async def delete(self, key: str):
        await self.redis.delete(key)

    async def get_json(self, key: str) -> Optional[dict]:
        value = await self.get(key)
        if value:
            return json.loads(value)
        return None

    async def set_json(self, key: str, value: dict, ttl: int = None):
        await self.set(key, json.dumps(value), ttl)

    async def close(self):
        await self.redis.close()

redis_client = RedisClient()

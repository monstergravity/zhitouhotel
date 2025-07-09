import motor.motor_asyncio
from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
import redis.asyncio as redis
from app.core.config import settings

# MongoDB
client: AsyncIOMotorClient = None
database: AsyncIOMotorDatabase = None

# Redis
redis_client: redis.Redis = None


async def connect_to_mongo():
    """Create database connection"""
    global client, database
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    database = client[settings.DATABASE_NAME]
    print(f"Connected to MongoDB: {settings.DATABASE_NAME}")


async def close_mongo_connection():
    """Close database connection"""
    global client
    if client:
        client.close()
        print("Disconnected from MongoDB")


async def connect_to_redis():
    """Create Redis connection"""
    global redis_client
    redis_client = redis.from_url(settings.REDIS_URL)
    print("Connected to Redis")


async def close_redis_connection():
    """Close Redis connection"""
    global redis_client
    if redis_client:
        await redis_client.close()
        print("Disconnected from Redis")


def get_database() -> AsyncIOMotorDatabase:
    """Get database instance"""
    return database


def get_redis() -> redis.Redis:
    """Get Redis instance"""
    return redis_client

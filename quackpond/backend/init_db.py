#!/usr/bin/env python3
"""
Database initialization script for QuackPond
Run with: python init_db.py
"""

import asyncio
import motor.motor_asyncio
from app.core.config import settings
from app.services.achievement_service import AchievementService


async def init_database():
    """Initialize database with predefined achievements and indexes"""
    print("Connecting to MongoDB...")
    client = motor.motor_asyncio.AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DATABASE_NAME]
    
    try:
        # Test connection
        await client.admin.command('ping')
        print(f"Connected to MongoDB: {settings.DATABASE_NAME}")
        
        # Initialize achievements
        print("Initializing achievements...")
        achievement_service = AchievementService(db)
        await achievement_service.initialize_achievements()
        print("✅ Achievements initialized")
        
        # Create indexes for better performance
        print("Creating database indexes...")
        
        # Users collection indexes
        await db.users.create_index("uuid", unique=True)
        await db.users.create_index("email", unique=True, sparse=True)
        print("✅ Users indexes created")
        
        # Drink logs collection indexes
        await db.drink_logs.create_index([("user_id", 1), ("date", 1)], unique=True)
        await db.drink_logs.create_index("user_id")
        await db.drink_logs.create_index("date")
        print("✅ Drink logs indexes created")
        
        # User achievements collection indexes
        await db.user_achievements.create_index([("user_id", 1), ("achievement_id", 1)], unique=True)
        await db.user_achievements.create_index("user_id")
        print("✅ User achievements indexes created")
        
        # Invites collection indexes
        await db.invites.create_index("code", unique=True)
        await db.invites.create_index("inviter_id")
        await db.invites.create_index("expires_at")
        print("✅ Invites indexes created")
        
        # Friendships collection indexes
        await db.friendships.create_index([("user1_id", 1), ("user2_id", 1)], unique=True)
        await db.friendships.create_index("user1_id")
        await db.friendships.create_index("user2_id")
        print("✅ Friendships indexes created")
        
        print("\n🎉 Database initialization completed successfully!")
        
        # Show some stats
        achievements_count = await db.achievements.count_documents({})
        print(f"📊 Total achievements available: {achievements_count}")
        
    except Exception as e:
        print(f"❌ Error initializing database: {e}")
        raise
    finally:
        client.close()
        print("Database connection closed")


if __name__ == "__main__":
    asyncio.run(init_database())

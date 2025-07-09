from datetime import datetime, date, timedelta
from typing import List, Dict, Any
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId

from app.models.achievement import Achievement, UserAchievement, PREDEFINED_ACHIEVEMENTS


class AchievementService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        self.achievements = db.achievements
        self.user_achievements = db.user_achievements
        self.users = db.users
        self.drink_logs = db.drink_logs

    async def initialize_achievements(self):
        """Initialize predefined achievements in the database"""
        for achievement_data in PREDEFINED_ACHIEVEMENTS:
            existing = await self.achievements.find_one({"name": achievement_data["name"]})
            if not existing:
                achievement = Achievement(**achievement_data)
                await self.achievements.insert_one(achievement.dict(by_alias=True))

    async def get_all_achievements(self) -> List[Dict[str, Any]]:
        """Get all available achievements"""
        achievements = await self.achievements.find({}).to_list(length=None)
        return [
            {
                "id": str(ach["_id"]),
                "name": ach["name"],
                "description": ach["description"],
                "icon": ach["icon"],
                "category": ach["category"],
                "points": ach["points"],
                "rarity": ach["rarity"]
            }
            for ach in achievements
        ]

    async def get_user_achievements(self, user_id: str) -> Dict[str, Any]:
        """Get all achievements for a user (unlocked and available)"""
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id

        # Get all achievements
        all_achievements = await self.achievements.find({}).to_list(length=None)
        
        # Get user's unlocked achievements
        user_achievements = await self.user_achievements.find({
            "user_id": user_object_id
        }).to_list(length=None)
        
        unlocked_ids = {str(ua["achievement_id"]) for ua in user_achievements}
        
        unlocked = []
        available = []
        
        for ach in all_achievements:
            ach_data = {
                "id": str(ach["_id"]),
                "name": ach["name"],
                "description": ach["description"],
                "icon": ach["icon"],
                "category": ach["category"],
                "points": ach["points"],
                "rarity": ach["rarity"]
            }
            
            if str(ach["_id"]) in unlocked_ids:
                # Find unlock date
                user_ach = next(ua for ua in user_achievements if str(ua["achievement_id"]) == str(ach["_id"]))
                ach_data["unlocked_at"] = user_ach["unlocked_at"]
                unlocked.append(ach_data)
            else:
                available.append(ach_data)
        
        return {
            "unlocked": unlocked,
            "available": available,
            "total_points": sum(ach["points"] for ach in unlocked)
        }

    async def get_unlocked_achievements(self, user_id: str) -> List[Dict[str, Any]]:
        """Get only unlocked achievements for a user"""
        result = await self.get_user_achievements(user_id)
        return result["unlocked"]

    async def get_available_achievements(self, user_id: str) -> List[Dict[str, Any]]:
        """Get only available (not unlocked) achievements for a user"""
        result = await self.get_user_achievements(user_id)
        return result["available"]

    async def check_and_unlock_achievements(self, user_id: str) -> List[Dict[str, Any]]:
        """Check and unlock new achievements for a user"""
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id

        # Get user data
        user = await self.users.find_one({"_id": user_object_id})
        if not user:
            return []

        # Get available achievements
        available_achievements = await self.get_available_achievements(str(user_object_id))
        new_achievements = []

        for achievement in available_achievements:
            achievement_doc = await self.achievements.find_one({"_id": ObjectId(achievement["id"])})
            if await self._check_achievement_criteria(user_object_id, achievement_doc):
                # Unlock achievement
                user_achievement = UserAchievement(
                    user_id=user_object_id,
                    achievement_id=ObjectId(achievement["id"]),
                    unlocked_at=datetime.now()
                )
                await self.user_achievements.insert_one(user_achievement.dict(by_alias=True))
                
                # Add to user's achievements list
                await self.users.update_one(
                    {"_id": user_object_id},
                    {
                        "$push": {
                            "achievements": {
                                "name": achievement["name"],
                                "unlocked_at": datetime.now()
                            }
                        }
                    }
                )
                
                achievement["unlocked_at"] = datetime.now()
                new_achievements.append(achievement)

        return new_achievements

    async def _check_achievement_criteria(self, user_id: ObjectId, achievement: Dict[str, Any]) -> bool:
        """Check if user meets achievement criteria"""
        criteria = achievement["criteria"]
        criteria_type = criteria["type"]

        if criteria_type == "total_logs":
            # Count total drink logs
            count = await self.drink_logs.count_documents({"user_id": user_id})
            return count >= criteria["target"]

        elif criteria_type == "daily_goal":
            # Check if user reached daily goal today
            today = date.today().isoformat()
            user = await self.users.find_one({"_id": user_id})
            goal = user.get("goal", 2000)
            
            daily_log = await self.drink_logs.find_one({
                "user_id": user_id,
                "date": today
            })
            
            return daily_log and daily_log["total_today"] >= goal

        elif criteria_type == "consecutive_days":
            # Check consecutive days streak
            user = await self.users.find_one({"_id": user_id})
            goal = user.get("goal", 2000)
            target_days = criteria["target"]
            
            current_date = date.today()
            consecutive_days = 0
            
            for i in range(target_days):
                check_date = current_date - timedelta(days=i)
                date_str = check_date.isoformat()
                
                daily_log = await self.drink_logs.find_one({
                    "user_id": user_id,
                    "date": date_str
                })
                
                if daily_log and daily_log["total_today"] >= goal:
                    consecutive_days += 1
                else:
                    break
            
            return consecutive_days >= target_days

        elif criteria_type == "total_amount":
            # Check total water consumed
            pipeline = [
                {"$match": {"user_id": user_id}},
                {"$group": {"_id": None, "total": {"$sum": "$total_today"}}}
            ]
            result = await self.drink_logs.aggregate(pipeline).to_list(length=1)
            total_amount = result[0]["total"] if result else 0
            return total_amount >= criteria["target"]

        elif criteria_type == "friends_count":
            # Check number of friends
            user = await self.users.find_one({"_id": user_id})
            friends_count = len(user.get("friends", []))
            return friends_count >= criteria["target"]

        return False

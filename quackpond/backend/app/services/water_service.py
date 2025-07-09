from datetime import datetime, date, timedelta
from typing import List, Dict, Any
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId

from app.models.drink_log import DrinkLog, DrinkEntry
from app.models.user import User


class WaterService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        self.drink_logs = db.drink_logs
        self.users = db.users

    async def log_water(self, user_id: str, amount: int, timestamp: datetime = None) -> Dict[str, Any]:
        """Log a water intake for a user"""
        if timestamp is None:
            timestamp = datetime.now()
        
        # Convert user_id to ObjectId if it's a string
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id

        # Get the date string
        log_date = timestamp.date().isoformat()
        time_str = timestamp.strftime("%H:%M")

        # Create drink entry
        drink_entry = DrinkEntry(
            amount=amount,
            time=time_str,
            timestamp=timestamp
        )

        # Find or create daily log
        daily_log = await self.drink_logs.find_one({
            "user_id": user_object_id,
            "date": log_date
        })

        if daily_log:
            # Update existing log
            new_total = daily_log["total_today"] + amount
            await self.drink_logs.update_one(
                {"_id": daily_log["_id"]},
                {
                    "$push": {"logs": drink_entry.dict()},
                    "$set": {
                        "total_today": new_total,
                        "updated_at": datetime.now()
                    }
                }
            )
        else:
            # Create new daily log
            new_log = DrinkLog(
                user_id=user_object_id,
                date=log_date,
                logs=[drink_entry],
                total_today=amount
            )
            await self.drink_logs.insert_one(new_log.dict(by_alias=True))

        return {
            "amount": amount,
            "time": time_str,
            "date": log_date,
            "total_today": daily_log["total_today"] + amount if daily_log else amount
        }

    async def get_daily_progress(self, user_id: str, target_date: date = None) -> Dict[str, Any]:
        """Get daily progress for a user"""
        if target_date is None:
            target_date = date.today()
        
        # Convert user_id to ObjectId if it's a string
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id

        # Get user to get their goal
        user = await self.users.find_one({"_id": user_object_id})
        if not user:
            raise ValueError("User not found")

        goal = user.get("goal", 2000)
        date_str = target_date.isoformat()

        # Get daily log
        daily_log = await self.drink_logs.find_one({
            "user_id": user_object_id,
            "date": date_str
        })

        if daily_log:
            total_today = daily_log["total_today"]
            logs = daily_log["logs"]
        else:
            total_today = 0
            logs = []

        progress_percentage = min((total_today / goal) * 100, 100) if goal > 0 else 0

        return {
            "user_id": str(user_object_id),
            "date": date_str,
            "total_today": total_today,
            "goal": goal,
            "progress_percentage": round(progress_percentage, 1),
            "logs": logs
        }

    async def get_water_history(self, user_id: str, days: int = 7) -> List[Dict[str, Any]]:
        """Get water intake history for the past N days"""
        # Convert user_id to ObjectId if it's a string
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id

        # Calculate date range
        end_date = date.today()
        start_date = end_date - timedelta(days=days-1)

        # Get logs for the date range
        logs = await self.drink_logs.find({
            "user_id": user_object_id,
            "date": {
                "$gte": start_date.isoformat(),
                "$lte": end_date.isoformat()
            }
        }).sort("date", -1).to_list(length=days)

        # Convert to response format
        history = []
        for log in logs:
            history.append({
                "date": log["date"],
                "total": log["total_today"],
                "logs": log["logs"]
            })

        return history

    async def delete_water_log(self, user_id: str, log_id: str) -> bool:
        """Delete a specific water log entry"""
        # Convert user_id to ObjectId if it's a string
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id

        # Find the daily log containing this entry
        daily_log = await self.drink_logs.find_one({
            "user_id": user_object_id,
            "logs.id": log_id
        })

        if not daily_log:
            raise ValueError("Log entry not found")

        # Find the specific log entry to get its amount
        log_entry = None
        for entry in daily_log["logs"]:
            if entry["id"] == log_id:
                log_entry = entry
                break

        if not log_entry:
            raise ValueError("Log entry not found")

        # Remove the entry and update total
        new_total = daily_log["total_today"] - log_entry["amount"]
        
        await self.drink_logs.update_one(
            {"_id": daily_log["_id"]},
            {
                "$pull": {"logs": {"id": log_id}},
                "$set": {
                    "total_today": max(0, new_total),
                    "updated_at": datetime.now()
                }
            }
        )

        return True

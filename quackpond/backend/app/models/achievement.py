from datetime import datetime
from typing import Optional, Dict, Any
from pydantic import BaseModel, Field
from bson import ObjectId


class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")


class Achievement(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    name: str = Field(..., description="Achievement name")
    description: str = Field(..., description="Achievement description")
    icon: str = Field(..., description="Achievement icon/emoji")
    category: str = Field(..., description="Achievement category (streak, milestone, etc.)")
    criteria: Dict[str, Any] = Field(..., description="Criteria to unlock this achievement")
    points: int = Field(default=10, description="Points awarded for this achievement")
    rarity: str = Field(default="common", description="Rarity: common, rare, epic, legendary")
    created_at: datetime = Field(default_factory=datetime.now)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
        schema_extra = {
            "example": {
                "name": "7-Day Streak",
                "description": "Drink water for 7 consecutive days",
                "icon": "🔥",
                "category": "streak",
                "criteria": {
                    "type": "consecutive_days",
                    "target": 7,
                    "min_daily_amount": 1000
                },
                "points": 50,
                "rarity": "rare"
            }
        }


class UserAchievement(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    user_id: PyObjectId = Field(..., description="Reference to User document")
    achievement_id: PyObjectId = Field(..., description="Reference to Achievement document")
    unlocked_at: datetime = Field(default_factory=datetime.now)
    progress: Dict[str, Any] = Field(default_factory=dict, description="Progress tracking data")

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}


# Predefined achievements
PREDEFINED_ACHIEVEMENTS = [
    {
        "name": "First Drop",
        "description": "Log your first water intake",
        "icon": "💧",
        "category": "milestone",
        "criteria": {"type": "total_logs", "target": 1},
        "points": 10,
        "rarity": "common"
    },
    {
        "name": "Daily Goal",
        "description": "Reach your daily water goal",
        "icon": "🎯",
        "category": "daily",
        "criteria": {"type": "daily_goal", "target": 1},
        "points": 20,
        "rarity": "common"
    },
    {
        "name": "3-Day Streak",
        "description": "Reach your daily goal for 3 consecutive days",
        "icon": "🔥",
        "category": "streak",
        "criteria": {"type": "consecutive_days", "target": 3},
        "points": 30,
        "rarity": "common"
    },
    {
        "name": "7-Day Streak",
        "description": "Reach your daily goal for 7 consecutive days",
        "icon": "🔥",
        "category": "streak",
        "criteria": {"type": "consecutive_days", "target": 7},
        "points": 50,
        "rarity": "rare"
    },
    {
        "name": "30-Day Streak",
        "description": "Reach your daily goal for 30 consecutive days",
        "icon": "🏆",
        "category": "streak",
        "criteria": {"type": "consecutive_days", "target": 30},
        "points": 200,
        "rarity": "epic"
    },
    {
        "name": "Hydration Hero",
        "description": "Drink 100 liters of water total",
        "icon": "🦸",
        "category": "milestone",
        "criteria": {"type": "total_amount", "target": 100000},
        "points": 100,
        "rarity": "rare"
    },
    {
        "name": "Social Butterfly",
        "description": "Add 5 friends",
        "icon": "🦋",
        "category": "social",
        "criteria": {"type": "friends_count", "target": 5},
        "points": 40,
        "rarity": "common"
    }
]

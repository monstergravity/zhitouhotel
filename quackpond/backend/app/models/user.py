from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, EmailStr, Field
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
    name: str
    unlocked_at: datetime


class User(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    uuid: str = Field(..., description="Unique identifier for anonymous users")
    email: Optional[EmailStr] = None
    nickname: Optional[str] = "Quacky"
    goal: int = Field(default=2000, description="Daily water goal in ml")
    cup_size: int = Field(default=250, description="Default cup size in ml")
    avatar: Optional[str] = None
    friends: List[str] = Field(default_factory=list, description="List of friend UUIDs")
    achievements: List[Achievement] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=datetime.now)
    updated_at: datetime = Field(default_factory=datetime.now)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
        schema_extra = {
            "example": {
                "uuid": "550e8400-e29b-41d4-a716-446655440000",
                "email": "user@example.com",
                "nickname": "Quacky",
                "goal": 2000,
                "cup_size": 250,
                "avatar": "https://example.com/avatar.jpg",
                "friends": ["550e8400-e29b-41d4-a716-446655440001"],
                "achievements": [
                    {
                        "name": "7-Day Streak",
                        "unlocked_at": "2025-07-05T10:00:00"
                    }
                ]
            }
        }


class UserCreate(BaseModel):
    email: Optional[EmailStr] = None
    nickname: Optional[str] = "Quacky"
    goal: int = 2000
    cup_size: int = 250
    avatar: Optional[str] = None


class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    nickname: Optional[str] = None
    goal: Optional[int] = None
    cup_size: Optional[int] = None
    avatar: Optional[str] = None


class UserInDB(User):
    hashed_password: Optional[str] = None

from datetime import datetime, date
from typing import List, Optional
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


class DrinkEntry(BaseModel):
    id: str = Field(default_factory=lambda: str(ObjectId()), description="Unique ID for this drink entry")
    amount: int = Field(..., description="Amount in ml")
    time: str = Field(..., description="Time in HH:MM format")
    timestamp: datetime = Field(default_factory=datetime.now, description="Full timestamp")

    class Config:
        schema_extra = {
            "example": {
                "id": "64f8a1b2c3d4e5f6a7b8c9d0",
                "amount": 250,
                "time": "10:30",
                "timestamp": "2025-07-05T10:30:00"
            }
        }


class DrinkLog(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    user_id: PyObjectId = Field(..., description="Reference to User document")
    date: str = Field(..., description="Date in YYYY-MM-DD format")
    logs: List[DrinkEntry] = Field(default_factory=list, description="List of drink entries for the day")
    total_today: int = Field(default=0, description="Total amount consumed today in ml")
    created_at: datetime = Field(default_factory=datetime.now)
    updated_at: datetime = Field(default_factory=datetime.now)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
        schema_extra = {
            "example": {
                "user_id": "64f8a1b2c3d4e5f6a7b8c9d0",
                "date": "2025-07-05",
                "logs": [
                    {
                        "id": "64f8a1b2c3d4e5f6a7b8c9d1",
                        "amount": 250,
                        "time": "10:30",
                        "timestamp": "2025-07-05T10:30:00"
                    },
                    {
                        "id": "64f8a1b2c3d4e5f6a7b8c9d2",
                        "amount": 300,
                        "time": "12:15",
                        "timestamp": "2025-07-05T12:15:00"
                    }
                ],
                "total_today": 550
            }
        }


class DrinkLogCreate(BaseModel):
    user_id: str
    amount: int
    timestamp: Optional[datetime] = None


class DrinkLogUpdate(BaseModel):
    amount: Optional[int] = None
    timestamp: Optional[datetime] = None

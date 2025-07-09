from datetime import datetime, timedelta
from typing import Optional
from pydantic import BaseModel, Field
from bson import ObjectId
import secrets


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


class Invite(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    code: str = Field(default_factory=lambda: secrets.token_urlsafe(16), description="Unique invite code")
    inviter_id: PyObjectId = Field(..., description="User who created the invite")
    message: str = Field(default="Join me on QuackPond!", description="Custom invite message")
    expires_at: datetime = Field(
        default_factory=lambda: datetime.now() + timedelta(days=7),
        description="Invite expiration date"
    )
    used_by: Optional[PyObjectId] = Field(None, description="User who used this invite")
    used_at: Optional[datetime] = Field(None, description="When the invite was used")
    is_active: bool = Field(default=True, description="Whether the invite is still active")
    created_at: datetime = Field(default_factory=datetime.now)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
        schema_extra = {
            "example": {
                "code": "abc123def456",
                "inviter_id": "64f8a1b2c3d4e5f6a7b8c9d0",
                "message": "Join me on QuackPond!",
                "expires_at": "2025-07-12T10:00:00",
                "is_active": True
            }
        }


class Friendship(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    user1_id: PyObjectId = Field(..., description="First user in friendship")
    user2_id: PyObjectId = Field(..., description="Second user in friendship")
    created_at: datetime = Field(default_factory=datetime.now)
    status: str = Field(default="active", description="Friendship status")

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

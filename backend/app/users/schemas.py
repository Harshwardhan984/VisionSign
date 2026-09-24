from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional
from datetime import datetime

class UserStatsSchema(BaseModel):
    total_xp: int
    streak_count: int
    longest_streak: int
    lessons_completed: int
    total_accuracy: float

    model_config = ConfigDict(from_attributes=True)

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    username: str
    avatar_url: Optional[str] = None
    created_at: datetime
    stats: Optional[UserStatsSchema] = None

    model_config = ConfigDict(from_attributes=True)

class UserUpdate(BaseModel):
    username: Optional[str] = None
    avatar_url: Optional[str] = None

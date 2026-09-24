from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class StreakResponse(BaseModel):
    streak_count: int
    longest_streak: int
    last_active_date: Optional[datetime] = None

class XPResponse(BaseModel):
    total_xp: int

class UserProgressSummary(BaseModel):
    total_xp: int
    streak_count: int
    longest_streak: int
    lessons_completed: int
    total_accuracy: float
    last_active_date: Optional[datetime] = None

class LessonProgressItem(BaseModel):
    lesson_id: int
    lesson_title: str
    unit_id: int
    status: str
    progress_percentage: float
    completed_at: Optional[datetime] = None

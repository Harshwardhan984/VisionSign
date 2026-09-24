from pydantic import BaseModel, ConfigDict
from typing import List, Optional
from datetime import datetime

class SignSchema(BaseModel):
    id: int
    label: str
    description: Optional[str] = None
    media_url: Optional[str] = None
    difficulty: str

    model_config = ConfigDict(from_attributes=True)

class LessonSchema(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    order: int
    status: str = "locked"  # locked, available, in_progress, completed
    xp: Optional[int] = 10
    signs: List[SignSchema] = []

    model_config = ConfigDict(from_attributes=True)


class UnitSchema(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    order: int
    icon: Optional[str] = "star"
    lessons: List[LessonSchema] = []

    model_config = ConfigDict(from_attributes=True)

class RoadmapResponse(BaseModel):
    units: List[UnitSchema]

class LessonCompletionResponse(BaseModel):
    success: bool
    xp_gained: int
    total_xp: int
    streak_count: int
    next_lesson_id: Optional[int] = None

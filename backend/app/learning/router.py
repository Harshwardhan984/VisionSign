from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.core.dependencies import get_current_user, get_optional_current_user
from app.users.models import User
from app.learning.schemas import RoadmapResponse, UnitSchema, LessonSchema, LessonCompletionResponse
from app.learning.service import (
    get_learning_roadmap, 
    get_lesson_detail, 
    start_lesson, 
    complete_lesson
)
from app.learning.models import Unit

router = APIRouter(prefix="/learning", tags=["Learning Roadmap"])

@router.get("/roadmap", response_model=RoadmapResponse, summary="Get Vertical Learning Roadmap")
def get_roadmap(current_user: User = Depends(get_optional_current_user), db: Session = Depends(get_db)):
    return get_learning_roadmap(current_user.id, db)

@router.get("/units", response_model=List[UnitSchema], summary="Get All Units")
def get_units(db: Session = Depends(get_db)):
    units = db.query(Unit).order_by(Unit.order.asc()).all()
    return units

@router.get("/units/{unit_id}", response_model=UnitSchema, summary="Get Single Unit Detail")
def get_unit(unit_id: int, db: Session = Depends(get_db)):
    unit = db.query(Unit).filter(Unit.id == unit_id).first()
    if not unit:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Unit not found.")
    return unit

@router.get("/lessons/{lesson_id}", response_model=LessonSchema, summary="Get Lesson Detail")
def get_lesson(lesson_id: int, current_user: User = Depends(get_optional_current_user), db: Session = Depends(get_db)):
    return get_lesson_detail(lesson_id, current_user.id, db)

@router.post("/lessons/{lesson_id}/start", summary="Start Lesson")
def start_lesson_endpoint(lesson_id: int, current_user: User = Depends(get_optional_current_user), db: Session = Depends(get_db)):
    return start_lesson(lesson_id, current_user.id, db)

@router.post("/lessons/{lesson_id}/complete", response_model=LessonCompletionResponse, summary="Complete Lesson")
def complete_lesson_endpoint(lesson_id: int, current_user: User = Depends(get_optional_current_user), db: Session = Depends(get_db)):
    return complete_lesson(lesson_id, current_user.id, db)


from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.users.models import User
from app.progress.schemas import UserProgressSummary, StreakResponse, XPResponse
from app.progress.service import (
    get_user_progress_summary, 
    get_user_streak, 
    get_user_xp, 
    get_user_lessons_progress
)

router = APIRouter(prefix="/progress", tags=["Progress"])

@router.get("/me", response_model=UserProgressSummary, summary="Get Full Progress Summary")
def get_my_progress(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return get_user_progress_summary(current_user.id, db)

@router.get("/streak", response_model=StreakResponse, summary="Get Streak Info")
def get_streak(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return get_user_streak(current_user.id, db)

@router.get("/xp", response_model=XPResponse, summary="Get Total XP")
def get_xp(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return get_user_xp(current_user.id, db)

@router.get("/lessons", summary="Get User Lessons Status List")
def get_lessons_progress(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return get_user_lessons_progress(current_user.id, db)

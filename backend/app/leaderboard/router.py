from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.leaderboard.service import get_weekly_leaderboard

router = APIRouter(prefix="/leaderboard", tags=["Leaderboard"])

@router.get("/weekly", summary="Get Weekly XP Leaderboard")
def get_leaderboard(db: Session = Depends(get_db)):
    return get_weekly_leaderboard(db)

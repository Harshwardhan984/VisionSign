from sqlalchemy.orm import Session
from app.users.models import User, UserStats
from app.learning.models import UserProgress, Lesson
from app.progress.schemas import UserProgressSummary, StreakResponse, XPResponse

def get_user_progress_summary(user_id: int, db: Session) -> UserProgressSummary:
    stats = db.query(UserStats).filter(UserStats.user_id == user_id).first()
    if not stats:
        stats = UserStats(user_id=user_id)
        db.add(stats)
        db.commit()
        db.refresh(stats)

    return UserProgressSummary(
        total_xp=stats.total_xp,
        streak_count=stats.streak_count,
        longest_streak=stats.longest_streak,
        lessons_completed=stats.lessons_completed,
        total_accuracy=stats.total_accuracy,
        last_active_date=stats.last_active_date
    )

def get_user_streak(user_id: int, db: Session) -> StreakResponse:
    stats = db.query(UserStats).filter(UserStats.user_id == user_id).first()
    if not stats:
        return StreakResponse(streak_count=0, longest_streak=0, last_active_date=None)
    return StreakResponse(
        streak_count=stats.streak_count,
        longest_streak=stats.longest_streak,
        last_active_date=stats.last_active_date
    )

def get_user_xp(user_id: int, db: Session) -> XPResponse:
    stats = db.query(UserStats).filter(UserStats.user_id == user_id).first()
    return XPResponse(total_xp=stats.total_xp if stats else 0)

def get_user_lessons_progress(user_id: int, db: Session):
    progs = db.query(UserProgress).filter(UserProgress.user_id == user_id).all()
    results = []
    for p in progs:
        lesson = db.query(Lesson).filter(Lesson.id == p.lesson_id).first()
        if lesson:
            results.append({
                "lesson_id": lesson.id,
                "lesson_title": lesson.title,
                "unit_id": lesson.unit_id,
                "status": p.status,
                "progress_percentage": p.progress_percentage,
                "completed_at": p.completed_at
            })
    return results

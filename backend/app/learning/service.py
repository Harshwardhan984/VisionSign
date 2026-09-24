from datetime import datetime, timezone, timedelta
from typing import Dict, Any, List
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.learning.models import Unit, Lesson, Sign, UserProgress
from app.users.models import User, UserStats

def get_learning_roadmap(user_id: int, db: Session) -> Dict[str, Any]:
    units = db.query(Unit).order_by(Unit.order.asc()).all()
    user_progs = db.query(UserProgress).filter(UserProgress.user_id == user_id).all()
    prog_map = {p.lesson_id: p.status for p in user_progs}

    roadmap_units = []
    for u in units:
        unit_lessons = []
        for l in u.lessons:
            current_status = prog_map.get(l.id)
            if not current_status:
                # Default status logic: first lesson is available if no progress exists
                current_status = "available" if (u.order == 1 and l.order == 1) else "locked"

            unit_lessons.append({
                "id": l.id,
                "title": l.title,
                "description": l.description,
                "order": l.order,
                "status": current_status,
                "xp": l.xp_reward,
                "signs": l.signs
            })

        roadmap_units.append({
            "id": u.id,
            "title": u.title,
            "description": u.description,
            "order": u.order,
            "icon": u.icon,
            "lessons": unit_lessons
        })

    return {"units": roadmap_units}


def get_lesson_detail(lesson_id: int, user_id: int, db: Session) -> Dict[str, Any]:
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Lesson with ID {lesson_id} not found."
        )

    prog = db.query(UserProgress).filter(
        UserProgress.user_id == user_id,
        UserProgress.lesson_id == lesson_id
    ).first()

    status_str = prog.status if prog else ("available" if lesson.order == 1 else "locked")

    return {
        "id": lesson.id,
        "title": lesson.title,
        "description": lesson.description,
        "order": lesson.order,
        "status": status_str,
        "xp": lesson.xp_reward,
        "signs": lesson.signs
    }


def start_lesson(lesson_id: int, user_id: int, db: Session) -> Dict[str, Any]:
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found.")

    prog = db.query(UserProgress).filter(
        UserProgress.user_id == user_id,
        UserProgress.lesson_id == lesson_id
    ).first()

    if not prog:
        prog = UserProgress(
            user_id=user_id,
            lesson_id=lesson_id,
            status="in_progress",
            progress_percentage=10.0
        )
        db.add(prog)
    elif prog.status != "completed":
        prog.status = "in_progress"

    db.commit()
    return {"success": True, "status": prog.status}


def complete_lesson(lesson_id: int, user_id: int, db: Session) -> Dict[str, Any]:
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found.")

    prog = db.query(UserProgress).filter(
        UserProgress.user_id == user_id,
        UserProgress.lesson_id == lesson_id
    ).first()

    if not prog:
        prog = UserProgress(user_id=user_id, lesson_id=lesson_id)
        db.add(prog)

    already_completed = (prog.status == "completed")
    prog.status = "completed"
    prog.progress_percentage = 100.0
    prog.completed_at = datetime.now(timezone.utc)

    # Award XP & update Streak if not already completed
    stats = db.query(UserStats).filter(UserStats.user_id == user_id).first()
    if not stats:
        stats = UserStats(user_id=user_id)
        db.add(stats)

    xp_gained = 0
    if not already_completed:
        xp_gained = lesson.xp_reward
        stats.total_xp += xp_gained
        stats.lessons_completed += 1

    # Update Streak logic
    now = datetime.now(timezone.utc)
    if stats.last_active_date:
        last_active = stats.last_active_date.replace(tzinfo=timezone.utc)
        delta = now.date() - last_active.date()
        if delta.days == 1:
            stats.streak_count += 1
        elif delta.days > 1:
            stats.streak_count = 1
    else:
        stats.streak_count = 1

    stats.longest_streak = max(stats.longest_streak, stats.streak_count)
    stats.last_active_date = now

    # Unlock next lesson
    next_lesson = db.query(Lesson).filter(
        Lesson.unit_id == lesson.unit_id,
        Lesson.order == lesson.order + 1
    ).first()

    if not next_lesson:
        # Check first lesson of next unit
        next_unit = db.query(Unit).filter(Unit.order == lesson.unit.order + 1).first()
        if next_unit:
            next_lesson = db.query(Lesson).filter(
                Lesson.unit_id == next_unit.id,
                Lesson.order == 1
            ).first()

    next_lesson_id = None
    if next_lesson:
        next_lesson_id = next_lesson.id
        next_prog = db.query(UserProgress).filter(
            UserProgress.user_id == user_id,
            UserProgress.lesson_id == next_lesson.id
        ).first()

        if not next_prog:
            next_prog = UserProgress(
                user_id=user_id,
                lesson_id=next_lesson.id,
                status="available",
                progress_percentage=0.0
            )
            db.add(next_prog)
        elif next_prog.status == "locked":
            next_prog.status = "available"

    db.commit()

    return {
        "success": True,
        "xp_gained": xp_gained,
        "total_xp": stats.total_xp,
        "streak_count": stats.streak_count,
        "next_lesson_id": next_lesson_id
    }

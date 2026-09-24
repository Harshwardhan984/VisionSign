from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.users.models import User, UserStats

def get_weekly_leaderboard(db: Session):
    top_stats = db.query(UserStats).join(User).order_by(desc(UserStats.total_xp)).limit(50).all()
    
    leaderboard = []
    for rank, stats in enumerate(top_stats, 1):
        leaderboard.append({
            "rank": rank,
            "user_id": stats.user.id,
            "name": stats.user.username,
            "avatar_url": stats.user.avatar_url,
            "xp": stats.total_xp,
            "streak": stats.streak_count
        })

    return {"leaderboard": leaderboard}

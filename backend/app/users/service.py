from sqlalchemy.orm import Session
from app.users.models import User, UserStats
from app.users.schemas import UserUpdate

def get_user_profile(user: User, db: Session) -> User:
    if not user.stats:
        stats = db.query(UserStats).filter(UserStats.user_id == user.id).first()
        if not stats:
            stats = UserStats(user_id=user.id)
            db.add(stats)
            db.commit()
            db.refresh(user)
    return user

def update_user_profile(user: User, data: UserUpdate, db: Session) -> User:
    if data.username is not None:
        user.username = data.username
    if data.avatar_url is not None:
        user.avatar_url = data.avatar_url
    db.commit()
    db.refresh(user)
    return user

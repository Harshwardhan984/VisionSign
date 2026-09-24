from datetime import datetime, timedelta, timezone
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.users.models import User, UserStats
from app.auth.models import RefreshToken
from app.auth.schemas import UserSignup, UserLogin, TokenResponse
from app.core.security import (
    hash_password, 
    verify_password, 
    create_access_token, 
    create_refresh_token,
    decode_token
)

def register_user(db: Session, data: UserSignup) -> User:
    existing_email = db.query(User).filter(User.email == data.email).first()
    if existing_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email address is already registered."
        )

    existing_username = db.query(User).filter(User.username == data.username).first()
    if existing_username:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username is already taken."
        )

    user = User(
        email=data.email,
        username=data.username,
        hashed_password=hash_password(data.password)
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    # Initialize UserStats
    stats = UserStats(user_id=user.id)
    db.add(stats)

    # Unlock Lesson 1 of Unit 1 if available
    from app.learning.models import Lesson, UserProgress
    first_lesson = db.query(Lesson).order_by(Lesson.id.asc()).first()
    if first_lesson:
        prog = UserProgress(
            user_id=user.id,
            lesson_id=first_lesson.id,
            status="available",
            progress_percentage=0.0
        )
        db.add(prog)

    db.commit()
    return user


def authenticate_user(db: Session, data: UserLogin) -> TokenResponse:
    user = db.query(User).filter(User.email == data.email).first()
    if not user or not verify_password(data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password."
        )

    access_token = create_access_token(user.id)
    refresh_token = create_refresh_token(user.id)

    # Store refresh token in DB
    ref_token_obj = RefreshToken(
        user_id=user.id,
        token=refresh_token,
        expires_at=datetime.now(timezone.utc) + timedelta(days=7)
    )
    db.add(ref_token_obj)
    db.commit()

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        token_type="bearer",
        expires_in=1440 * 60
    )


def refresh_access_token(db: Session, refresh_token_str: str) -> TokenResponse:
    payload = decode_token(refresh_token_str)
    if not payload or payload.get("type") != "refresh":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token."
        )

    db_token = db.query(RefreshToken).filter(
        RefreshToken.token == refresh_token_str,
        RefreshToken.revoked == False
    ).first()

    if not db_token or db_token.expires_at.replace(tzinfo=timezone.utc) < datetime.now(timezone.utc):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token has been revoked or expired."
        )

    user_id = payload.get("sub")
    new_access_token = create_access_token(user_id)
    new_refresh_token = create_refresh_token(user_id)

    # Revoke old refresh token & save new one
    db_token.revoked = True
    new_db_token = RefreshToken(
        user_id=int(user_id),
        token=new_refresh_token,
        expires_at=datetime.now(timezone.utc) + timedelta(days=7)
    )
    db.add(new_db_token)
    db.commit()

    return TokenResponse(
        access_token=new_access_token,
        refresh_token=new_refresh_token,
        token_type="bearer",
        expires_in=1440 * 60
    )


def revoke_user_refresh_token(db: Session, refresh_token_str: str) -> bool:
    db_token = db.query(RefreshToken).filter(RefreshToken.token == refresh_token_str).first()
    if db_token:
        db_token.revoked = True
        db.commit()
    return True

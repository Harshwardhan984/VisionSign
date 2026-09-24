from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user, get_optional_current_user
from app.users.models import User
from app.users.schemas import UserResponse, UserUpdate
from app.users.service import get_user_profile, update_user_profile

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/me", response_model=UserResponse, summary="Get Current User Profile")
def get_me(current_user: User = Depends(get_optional_current_user), db: Session = Depends(get_db)):
    return get_user_profile(current_user, db)


@router.put("/me", response_model=UserResponse, summary="Update Profile")
def update_me(payload: UserUpdate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return update_user_profile(current_user, payload, db)

@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT, summary="Delete Account")
def delete_me(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    db.delete(current_user)
    db.commit()
    return None

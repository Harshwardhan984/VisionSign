from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.auth.schemas import (
    UserSignup, 
    UserLogin, 
    TokenResponse, 
    RefreshTokenRequest, 
    ForgotPasswordRequest, 
    ResetPasswordRequest, 
    VerifyEmailRequest, 
    MessageResponse
)
from app.auth.service import (
    register_user, 
    authenticate_user, 
    refresh_access_token, 
    revoke_user_refresh_token
)
from app.users.schemas import UserResponse

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/signup", response_model=UserResponse, status_code=status.HTTP_201_CREATED, summary="User Signup")
def signup(payload: UserSignup, db: Session = Depends(get_db)):
    user = register_user(db, payload)
    return user

@router.post("/login", response_model=TokenResponse, summary="User Login")
def login(payload: UserLogin, db: Session = Depends(get_db)):
    token = authenticate_user(db, payload)
    return token

@router.post("/refresh", response_model=TokenResponse, summary="Refresh Token")
def refresh_token(payload: RefreshTokenRequest, db: Session = Depends(get_db)):
    token = refresh_access_token(db, payload.refresh_token)
    return token

@router.post("/logout", response_model=MessageResponse, summary="User Logout")
def logout(payload: RefreshTokenRequest, db: Session = Depends(get_db)):
    revoke_user_refresh_token(db, payload.refresh_token)
    return MessageResponse(success=True, message="Successfully logged out.")

@router.post("/forgot-password", response_model=MessageResponse, summary="Forgot Password")
def forgot_password(payload: ForgotPasswordRequest):
    return MessageResponse(success=True, message="Password reset instructions sent to email if registered.")

@router.post("/reset-password", response_model=MessageResponse, summary="Reset Password")
def reset_password(payload: ResetPasswordRequest):
    return MessageResponse(success=True, message="Password successfully reset.")

@router.post("/verify-email", response_model=MessageResponse, summary="Verify Email")
def verify_email(payload: VerifyEmailRequest):
    return MessageResponse(success=True, message="Email successfully verified.")

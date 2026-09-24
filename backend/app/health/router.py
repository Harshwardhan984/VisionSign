from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.core.database import get_db
from app.ml.model_loader import get_model_instance

router = APIRouter(prefix="", tags=["Health Check"])

@router.get("/health", summary="Application & Database Health Check")
def health_check(db: Session = Depends(get_db)):
    db_status = "connected"
    try:
        db.execute(text("SELECT 1"))
    except Exception:
        db_status = "disconnected"

    model = get_model_instance()
    model_health = model.health_check()
    model_status = model_health.get("status", "unavailable")

    overall_status = "healthy"
    if db_status != "connected" or model_status != "loaded":
        overall_status = "degraded"

    return {
        "status": overall_status,
        "database": db_status,
        "model": model_status,
        "model_info": model_health
    }

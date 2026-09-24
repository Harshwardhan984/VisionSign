import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError

from app.core.config import settings
from app.core.database import Base, engine
from app.db_seed import seed_database

# Import routers
from app.auth.router import router as auth_router
from app.users.router import router as users_router
from app.learning.router import router as learning_router
from app.progress.router import router as progress_router
from app.leaderboard.router import router as leaderboard_router
from app.ml.router import router as ml_router
from app.websocket.translate import router as ws_translate_router
from app.websocket.practice import router as ws_practice_router
from app.health.router import router as health_router

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("visionsign.main")

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Initializing VisionSign Backend...")
    try:
        Base.metadata.create_all(bind=engine)
        seed_database()
    except Exception as e:
        logger.warning(f"Database initialization exception: {e}")
    yield
    logger.info("Shutting down VisionSign Backend.")

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="VisionSign Real-Time ASL Learning & Translation Platform API",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Custom Validation Error Handler
@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={
            "success": False,
            "error": {
                "code": "VALIDATION_ERROR",
                "message": "Invalid input format or missing fields.",
                "details": exc.errors()
            }
        }
    )

# Include Routers
app.include_router(health_router)
app.include_router(auth_router, prefix=settings.API_V1_STR)
app.include_router(users_router, prefix=settings.API_V1_STR)
app.include_router(learning_router, prefix=settings.API_V1_STR)
app.include_router(progress_router, prefix=settings.API_V1_STR)
app.include_router(leaderboard_router, prefix=settings.API_V1_STR)
app.include_router(ml_router, prefix=settings.API_V1_STR)
app.include_router(ws_translate_router)
app.include_router(ws_practice_router)

@app.get("/", summary="Root Endpoint")
def root():
    return {
        "title": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "docs": "/docs",
        "health": "/health"
    }

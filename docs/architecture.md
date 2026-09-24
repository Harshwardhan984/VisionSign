# VisionSign Architecture & System Design

VisionSign is designed as a decoupled, modular full-stack application for real-time American Sign Language (ASL) learning and AI computer vision translation.

```text
                               +-----------------------------+
                               |    React + Vite Frontend    |
                               |   (Duolingo Blue Theme)     |
                               +--------------+--------------+
                                              |
                                      HTTPS & WebSockets
                                              |
                                              v
                               +--------------+--------------+
                               |       FastAPI Backend       |
                               |   (REST & WS Controllers)   |
                               +-------+--------------+------+
                                       |              |
                    +------------------+              +------------------+
                    |                                                    |
                    v                                                    v
     +--------------+--------------+                      +--------------+--------------+
     |   PostgreSQL Database DB    |                      |     ML Inference Engine     |
     | (SQLAlchemy ORM + Alembic)  |                      |   (SignLanguageModel Abstr)  |
     +-----------------------------+                      +-----------------------------+
```

## Modular Components

### 1. Frontend Web App (`frontend/`)
- Built using React 18, TypeScript, Vite, and Tailwind CSS.
- Gamified UI featuring rounded 3D cards, progress bars, confidence indicators, and a winding vertical roadmap (`/learn`).
- Real-time webcam processing capturing temporal keypoints and streaming over WebSockets to `/ws/translate` and `/ws/practice/{lesson_id}`.

### 2. Backend Application (`backend/app/`)
- Built on FastAPI for rapid async performance and native OpenAPI docs (`/docs`).
- Auth module: JWT access and refresh token management with password hashing via `bcrypt`.
- Learning & Progress module: Manages Units, Lessons, Signs, User Progress, XP rewards, streaks, and weekly leaderboards.
- Health Check module: Monitors DB status & ML engine availability.

### 3. Database Layer (`backend/app/core/database.py`)
- PostgreSQL database connected via SQLAlchemy ORM.
- Alembic database migration support.
- Fully normalized schema separating users, stats, refresh tokens, units, lessons, signs, progress, attempts, and leaderboard snapshots.

### 4. ML Abstraction Pipeline (`backend/app/ml/`)
- `SignLanguageModel` abstract interface exposing `predict` and `predict_top_k`.
- Input Contract: `30 temporal frames × 1662 keypoints`.
- Strict shape validation throwing `400 Bad Request` on malformed dimensions.
- `CNNModel` loader seamlessly loads ONNX binary models (`asl_cnn_v1.onnx`) or falls back gracefully to `MockModel` placeholder without frontend code changes.

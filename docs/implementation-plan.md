# VisionSign Implementation Plan

VisionSign is a real-time ASL (American Sign Language) learning and translation platform built with a Duolingo-inspired web interface, FastAPI backend, PostgreSQL database, and extensible ML inference pipeline for 30x1662 frame keypoints.

---

## Architecture Overview

```text
               +-------------------------------------------+
               |        React + TypeScript + Vite          |
               |  (Duolingo-inspired UI: #1CB0F6 Theme)    |
               +--------------------+----------------------+
                                    |
                         REST API / WebSockets
                                    v
               +--------------------+----------------------+
               |          FastAPI Backend Application      |
               |  - Auth (JWT/Bcrypt)  - Learning Engine   |
               |  - Progress & XP      - WS Real-time      |
               +--------------------+----------------------+
                                    |
                   +----------------+----------------+
                   |                                 |
                   v                                 v
        +----------------------+          +----------------------+
        | PostgreSQL Database  |          | ML Model Abstraction |
        | (SQLAlchemy/Alembic) |          | (30x1662 Keypoints)  |
        +----------------------+          +----------------------+
```

---

## Phase Breakdown

### Phase 1: Project Setup & Core Configuration
- [x] Project structure initialization (backend, frontend, docs, docker).
- [ ] Backend setup (`requirements.txt`, FastAPI app config, CORS, security headers, database session handling).
- [ ] Frontend setup (`package.json`, Vite config, Tailwind CSS / custom variables theme `#1CB0F6`, router setup).
- [ ] Docker compose & `.env.example` configurations.

### Phase 2: Database Schema & Seed Data
- [ ] Database models: `User`, `RefreshToken`, `Unit`, `Lesson`, `Sign`, `UserProgress`, `UserStats`, `PracticeAttempt`, `LeaderboardSnapshot`.
- [ ] Alembic migrations set up for PostgreSQL.
- [ ] Seed script to populate 3 Units, 15 Lessons, and ASL Signs with reference media.

### Phase 3: Backend Authentication & User Management
- [ ] JWT authentication (Signup, Login, Refresh, Logout, Forgot/Reset Password).
- [ ] Password hashing via `passlib[bcrypt]` / `pwdlib`.
- [ ] User profile routes (`GET /api/users/me`).

### Phase 4: Learning, Progress & Leaderboard APIs
- [ ] Learning routes (`GET /api/learning/roadmap`, `GET /api/learning/units`, `GET /api/learning/lessons/{id}`, lesson start/complete).
- [ ] Progress tracking routes (`GET /api/progress/me`, streak calculation, XP awards, lesson completion).
- [ ] Gamified Leaderboard route (`GET /api/leaderboard/weekly`).

### Phase 5: ML Inference Pipeline & Validation
- [ ] `SignLanguageModel` interface definition (`load_model`, `predict`, `predict_top_k`, `health_check`).
- [ ] Mock model implementation & `CNNModel` loader placeholder.
- [ ] Keypoint validation logic for `30 frames × 1662 features` shape.
- [ ] REST Prediction endpoint `POST /api/predict`.

### Phase 6: Real-Time WebSockets
- [ ] `/ws/translate` WebSocket endpoint maintaining rolling 30-frame keypoint buffer.
- [ ] `/ws/practice/{lesson_id}` WebSocket endpoint evaluating user sign accuracy against target sign.

### Phase 7: Frontend UI Implementation
- [ ] Duolingo-styled theme & design tokens (`--primary: #1CB0F6`, rounded cards, badges, progress bars).
- [ ] Navigation header, Home Dashboard, Profile & Leaderboard pages.
- [ ] Interactive vertical/winding Learning Roadmap page (`/learn`).
- [ ] Interactive Lesson experience page (`/learn/lesson/:id`) with webcam integration & practice feedback.
- [ ] Dedicated Real-Time Translation page (`/translate`) with live webcam keypoint stream, confidence meter, and session history.

### Phase 8: Testing & Quality Assurance
- [ ] Pytest suite for backend APIs (Auth, Learning, Progress, Prediction shape validation, WS mock tests).
- [ ] Frontend test suites & verification.
- [ ] Integration validation.

### Phase 9: Comprehensive Documentation
- [ ] Individual API group docs (`docs/API/*.txt` & `docs/API/README.txt`).
- [ ] `architecture.md`, `database.md`, `ml-integration.md`, `setup.md`, `README.md`.

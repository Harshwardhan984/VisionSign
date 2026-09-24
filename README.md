# VisionSign — Real-Time ASL Learning & AI Translation Platform

VisionSign is an end-to-end American Sign Language (ASL) learning and real-time computer vision translation platform featuring a Duolingo-inspired web experience, FastAPI backend, PostgreSQL database, and extensible ML inference pipeline for 30x1662 temporal frame keypoint arrays.

---

## 🌟 Key Features

1. **Duolingo-Style Learning Roadmap (`/learn`)**
   - Vertical winding roadmap with Units, Lessons, and Signs.
   - Lesson node statuses: Locked, Available, In-Progress, Completed.
   - Gamified rewards with XP points, streak tracking, and unlockable levels.

2. **Interactive Lesson Experience (`/learn/lesson/:id`)**
   - Target ASL sign description and reference pose instructions.
   - Live webcam camera integration with real-time gesture detection.
   - Real-time confidence meter and correctness feedback modals (+10 XP awards).

3. **Real-Time Translation Experience (`/translate`)**
   - Dedicated camera translation interface streaming 30x1662 keypoints over WebSockets (`/ws/translate`).
   - Rolling gesture prediction with confidence score display and top-K candidate predictions.
   - Session translation history log (`HELLO → THANK YOU → YES`).

4. **Gamification & Profile (`/profile` & `/leaderboard`)**
   - User profile stats (XP, active streak, longest streak, accuracy, completed lessons).
   - Weekly gamified XP leaderboard ranking top learners.

5. **Plug-and-Play ML Model Abstraction (`backend/app/ml/`)**
   - Modular `SignLanguageModel` interface accepting 30 temporal frames × 1662 features (`(30, 1662)` float32 matrix).
   - Plug in your trained CNN model (`.onnx`) without modifying any frontend or API route code!

---

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18, TypeScript, Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS & Custom `#1CB0F6` Duolingo Design Tokens
- **Icons**: Lucide React

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **ORM & Migrations**: SQLAlchemy & Alembic
- **Authentication**: JWT & Bcrypt password hashing
- **Real-Time**: WebSockets
- **Computer Vision & ML**: OpenCV, NumPy, ONNX Runtime

### Database
- **Primary DB**: PostgreSQL
- **Dev/Test Fallback**: SQLite

---

## 📂 Project Structure

```text
VisionSign/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── core/           # Config, Security, Database, Dependencies
│   │   ├── auth/           # Signup, Login, Refresh, Logout
│   │   ├── users/          # Profile management & Stats
│   │   ├── learning/       # Units, Lessons, Signs, Roadmap Engine
│   │   ├── progress/       # XP, Streaks, Lesson Completion
│   │   ├── leaderboard/    # Gamified Weekly Leaderboard
│   │   ├── ml/             # ML Model Interface, Loader, Preprocessing (30x1662)
│   │   ├── websocket/      # /ws/translate & /ws/practice WebSockets
│   │   └── health/         # /health endpoint
│   ├── models/             # ML model binary folder (asl_cnn_v1.onnx)
│   ├── alembic/            # Database migrations
│   ├── tests/              # Pytest backend test suite
│   ├── requirements.txt
│   ├── .env.example
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Button, Card, ProgressBar, Roadmap, LessonNode, Badges
│   │   ├── pages/          # Home, Learn, Lesson, Translate, Profile, Leaderboard, Login, Signup
│   │   ├── services/       # Axios API, Auth, Learning, WebSocket client
│   │   ├── theme/          # Color tokens & typography
│   │   ├── types/          # TypeScript interfaces
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── .env.example
│   └── Dockerfile
│
├── docs/
│   ├── API/                # Individual API documentation (.txt files)
│   ├── architecture.md
│   ├── database.md
│   ├── ml-integration.md
│   ├── setup.md
│   └── implementation-plan.md
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

---

## 🚀 Quick Start Guide

### 1. Backend Setup

```bash
cd backend

# Create virtual environment & activate
python -m venv venv
# Windows: venv\Scripts\activate
# Linux/macOS: source venv/bin/activate

# Install requirements
pip install -r requirements.txt

# Seed database & tables
python app/db_seed.py

# Run FastAPI backend
uvicorn app.main:app --reload --port 8000
```

FastAPI OpenAPI Swagger documentation is live at: `http://localhost:8000/docs`.

---

### 2. Frontend Setup

```bash
cd frontend

# Install packages
npm install

# Start Vite server
npm run dev
```

VisionSign web app opens at `http://localhost:5173`.

---

### 3. Running with Docker Compose

```bash
docker-compose up --build
```

---

## 🤖 ML Model Integration

VisionSign expects input shape: `30 frames × 1662 keypoints`.

To plug in your trained CNN model:
1. Save your `.onnx` file into `backend/models/asl_cnn_v1.onnx`.
2. Set `MODEL_PATH=models/asl_cnn_v1.onnx` in `backend/.env`.
3. Restart backend. `CNNModel` in `backend/app/ml/model_loader.py` automatically loads it!

Refer to [`docs/ml-integration.md`](file:///d:/user%20Harsh/OneDrive/Documents/Btech%20Project/stage%20III/VisionSign/docs/ml-integration.md) for full details.

---

## 🧪 Testing

Run backend tests:

```bash
cd backend
pytest
```

---

## 📄 API Documentation

Full documentation for each API endpoint is provided in [`docs/API/`](file:///d:/user%20Harsh/OneDrive/Documents/Btech%20Project/stage%20III/VisionSign/docs/API/README.txt).

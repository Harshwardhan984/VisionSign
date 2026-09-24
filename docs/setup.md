# VisionSign Setup & Installation Guide

This guide covers local environment setup, database setup, running the FastAPI backend, running the React Vite frontend, and running using Docker Compose.

---

## Prerequisites

- Node.js v18+ and npm
- Python 3.10+
- PostgreSQL (or SQLite for quick local dev)
- Docker & Docker Compose (optional for containerized deployment)

---

## Local Setup

### 1. Clone & Configure Environment

```bash
cd VisionSign

# Copy environment template
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

---

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations & seed initial database
python app/db_seed.py

# Start FastAPI development server
uvicorn app.main:app --reload --port 8000
```

FastAPI server runs at `http://localhost:8000`.
OpenAPI documentation available at `http://localhost:8000/docs`.

---

### 3. Frontend Setup

```bash
cd frontend

# Install Node dependencies
npm install

# Start Vite dev server
npm run dev
```

React Web Application runs at `http://localhost:5173`.

---

### 4. Running Backend Unit Tests

```bash
cd backend
pytest
```

---

## Running with Docker Compose

To launch the complete stack (PostgreSQL, FastAPI Backend, React Frontend):

```bash
docker-compose up --build
```

Services:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8000`
- PostgreSQL: `localhost:5432`

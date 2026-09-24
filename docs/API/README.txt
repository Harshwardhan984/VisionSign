VisionSign API Documentation Index
====================================

This directory contains endpoint documentation files for VisionSign API modules:

1. auth.txt
   - POST /api/auth/signup
   - POST /api/auth/login
   - POST /api/auth/refresh
   - POST /api/auth/logout
   - POST /api/auth/forgot-password
   - POST /api/auth/reset-password
   - POST /api/auth/verify-email

2. users.txt
   - GET /api/users/me
   - PUT /api/users/me
   - DELETE /api/users/me

3. learning.txt
   - GET /api/learning/roadmap
   - GET /api/learning/units
   - GET /api/learning/units/{id}
   - GET /api/learning/lessons/{id}
   - POST /api/learning/lessons/{id}/start
   - POST /api/learning/lessons/{id}/complete

4. progress.txt
   - GET /api/progress/me
   - GET /api/progress/streak
   - GET /api/progress/xp
   - GET /api/progress/lessons

5. leaderboard.txt
   - GET /api/leaderboard/weekly

6. prediction.txt
   - POST /api/predict

7. websocket.txt
   - WS /ws/translate
   - WS /ws/practice/{lesson_id}

8. health.txt
   - GET /health

Interactive OpenAPI Swagger UI is available live at:
http://localhost:8000/docs

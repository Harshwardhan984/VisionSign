# VisionSign Database Schema Documentation

VisionSign uses PostgreSQL (with SQLite support for dev/testing) managed via SQLAlchemy ORM and Alembic migrations.

## Entity Relationship Diagram (ERD)

```text
  [users] 1 ----- 1 [user_stats]
     |
     | 1 --- N [refresh_tokens]
     | 1 --- N [user_progress] N --- 1 [lessons] N --- 1 [units]
     |                                    |
     | 1 --- N [practice_attempts] N ----- 1 [signs]
```

## Tables Overview

### 1. `users`
- `id` (INT, PK, Auto-increment)
- `email` (VARCHAR, Unique, Indexed)
- `username` (VARCHAR, Unique, Indexed)
- `hashed_password` (VARCHAR)
- `avatar_url` (VARCHAR, Nullable)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### 2. `user_stats`
- `id` (INT, PK)
- `user_id` (INT, FK -> users.id, Unique)
- `total_xp` (INT, Default 0)
- `streak_count` (INT, Default 0)
- `longest_streak` (INT, Default 0)
- `last_active_date` (TIMESTAMP, Nullable)
- `lessons_completed` (INT, Default 0)
- `total_accuracy` (FLOAT, Default 100.0)

### 3. `refresh_tokens`
- `id` (INT, PK)
- `user_id` (INT, FK -> users.id)
- `token` (VARCHAR, Unique, Indexed)
- `expires_at` (TIMESTAMP)
- `revoked` (BOOLEAN, Default False)

### 4. `units`
- `id` (INT, PK)
- `title` (VARCHAR)
- `description` (TEXT)
- `order` (INT)
- `icon` (VARCHAR)

### 5. `lessons`
- `id` (INT, PK)
- `unit_id` (INT, FK -> units.id)
- `title` (VARCHAR)
- `description` (TEXT)
- `order` (INT)
- `xp_reward` (INT, Default 10)

### 6. `signs`
- `id` (INT, PK)
- `lesson_id` (INT, FK -> lessons.id)
- `label` (VARCHAR, Indexed)
- `description` (TEXT)
- `media_url` (VARCHAR)
- `difficulty` (VARCHAR)

### 7. `user_progress`
- `id` (INT, PK)
- `user_id` (INT, FK -> users.id)
- `lesson_id` (INT, FK -> lessons.id)
- `status` (VARCHAR: locked, available, in_progress, completed)
- `progress_percentage` (FLOAT)
- `completed_at` (TIMESTAMP)

### 8. `practice_attempts`
- `id` (INT, PK)
- `user_id` (INT, FK -> users.id)
- `sign_id` (INT, FK -> signs.id, Nullable)
- `lesson_id` (INT, FK -> lessons.id)
- `predicted_class` (VARCHAR)
- `confidence` (FLOAT)
- `correct` (BOOLEAN)
- `created_at` (TIMESTAMP)

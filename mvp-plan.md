# MVP Plan: FitKids MVP Demo

## Description
A kid-friendly fitness web demo featuring Jak the cartoon trainer, browsable workout categories, a guided exercise player, and a gamified achievement system for ages 8–12.

## Tech Stack
- **frontend**: React + Vite + Tailwind CSS
- **backend**: Node.js + Express
- **database**: SQLite (better-sqlite3)
- **testing**: Playwright

## Features
1. Jak Character Dashboard — animated mascot greeting with a daily workout suggestion and motivational message
2. Activity Browser — categorized fitness activities (Dance, Yoga, Strength) with difficulty level and duration badges
3. Guided Workout Player — step-by-step exercise view with a countdown timer and Jak coaching cues per move
4. Achievement Badges — gamified reward system that unlocks cartoon trophies after completing workouts
5. Streak & Progress Tracker — weekly activity calendar and total points earned to encourage daily habits

## Pages
- Dashboard
- Activities
- Workout Player
- Achievements

## API Endpoints
- GET /api/activities
- GET /api/activities/:id
- GET /api/activities/:id/steps
- GET /api/progress
- POST /api/progress/complete
- GET /api/achievements

## Data Models
### Activity
Fields: id, name, category, durationSeconds, difficulty, description, coverEmoji, createdAt

### WorkoutStep
Fields: id, activityId, stepOrder, instruction, durationSeconds, jakMessage

### Progress
Fields: id, activityId, completedAt, pointsEarned

### Achievement
Fields: id, name, description, iconEmoji, condition, unlockedAt

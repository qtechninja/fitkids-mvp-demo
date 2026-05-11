const db = require('../db');

db.exec(`
  CREATE TABLE IF NOT EXISTS activities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    durationSeconds INTEGER NOT NULL,
    difficulty TEXT NOT NULL,
    description TEXT NOT NULL,
    coverEmoji TEXT NOT NULL DEFAULT '🏃',
    createdAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS workout_steps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    activityId INTEGER NOT NULL,
    stepOrder INTEGER NOT NULL,
    instruction TEXT NOT NULL,
    durationSeconds INTEGER NOT NULL,
    jakMessage TEXT NOT NULL,
    FOREIGN KEY (activityId) REFERENCES activities(id)
  );

  CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    activityId INTEGER NOT NULL,
    completedAt TEXT NOT NULL DEFAULT (datetime('now')),
    pointsEarned INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (activityId) REFERENCES activities(id)
  );

  CREATE TABLE IF NOT EXISTS achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    iconEmoji TEXT NOT NULL,
    condition TEXT NOT NULL,
    unlockedAt TEXT
  );
`);

const db = require('../db');

const getAll = () =>
  db
    .prepare(
      `SELECT p.*, a.name as activityName, a.category, a.difficulty, a.coverEmoji
       FROM progress p
       JOIN activities a ON p.activityId = a.id
       ORDER BY p.completedAt DESC`
    )
    .all();

const create = (activityId, pointsEarned) => {
  const completedAt = new Date().toISOString();
  const result = db
    .prepare('INSERT INTO progress (activityId, completedAt, pointsEarned) VALUES (?, ?, ?)')
    .run(activityId, completedAt, pointsEarned);
  return db.prepare('SELECT * FROM progress WHERE id = ?').get(result.lastInsertRowid);
};

function calculateStreak(records) {
  const dates = [
    ...new Set(records.map((r) => r.completedAt.split('T')[0])),
  ].sort().reverse();

  if (dates.length === 0) return 0;

  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  if (dates[0] !== today && dates[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1]);
    const curr = new Date(dates[i]);
    const diffDays = Math.round((prev - curr) / 86400000);
    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

const getSummary = () => {
  const records = getAll();
  const totalPoints = records.reduce((sum, r) => sum + r.pointsEarned, 0);
  const totalWorkouts = records.length;
  const currentStreak = calculateStreak(records);

  const now = new Date();
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  });

  const activeDates = new Set(records.map((r) => r.completedAt.split('T')[0]));
  const weeklyActivity = weekDates.map((date) => ({
    date,
    active: activeDates.has(date),
  }));

  return { records, totalPoints, totalWorkouts, currentStreak, weeklyActivity };
};

const pointsForDifficulty = (difficulty) => {
  if (difficulty === 'Hard') return 150;
  if (difficulty === 'Medium') return 100;
  return 50;
};

module.exports = { getAll, create, getSummary, calculateStreak, pointsForDifficulty };

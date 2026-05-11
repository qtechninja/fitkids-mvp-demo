const express = require('express');
const router = express.Router();
const Progress = require('../models/progress');
const Activity = require('../models/activity');
const Achievement = require('../models/achievement');

function checkAndUnlockAchievements() {
  const allProgress = Progress.getAll();
  const locked = Achievement.getAll().filter((a) => !a.unlockedAt);
  const now = new Date().toISOString();
  const newlyUnlocked = [];

  const totalWorkouts = allProgress.length;
  const totalPoints = allProgress.reduce((sum, r) => sum + r.pointsEarned, 0);
  const danceCount = allProgress.filter((r) => r.category === 'Dance').length;
  const yogaCount = allProgress.filter((r) => r.category === 'Yoga').length;
  const strengthCount = allProgress.filter((r) => r.category === 'Strength').length;
  const streak = Progress.calculateStreak(allProgress);

  const conditionMet = (condition) => {
    switch (condition) {
      case 'first_workout': return totalWorkouts >= 1;
      case 'workouts_5': return totalWorkouts >= 5;
      case 'workouts_10': return totalWorkouts >= 10;
      case 'dance_3': return danceCount >= 3;
      case 'yoga_3': return yogaCount >= 3;
      case 'strength_3': return strengthCount >= 3;
      case 'points_300': return totalPoints >= 300;
      case 'streak_3': return streak >= 3;
      case 'streak_7': return streak >= 7;
      default: return false;
    }
  };

  for (const achievement of locked) {
    if (conditionMet(achievement.condition)) {
      Achievement.unlock(achievement.id, now);
      newlyUnlocked.push({ ...achievement, unlockedAt: now });
    }
  }

  return newlyUnlocked;
}

router.get('/', (req, res) => {
  try {
    const summary = Progress.getSummary();
    res.json({ data: summary });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

router.post('/complete', (req, res) => {
  try {
    const { activityId } = req.body;
    if (!activityId) return res.status(400).json({ error: 'activityId is required' });

    const activity = Activity.getById(activityId);
    if (!activity) return res.status(404).json({ error: 'Activity not found' });

    const points = Progress.pointsForDifficulty(activity.difficulty);
    const record = Progress.create(activityId, points);
    const newAchievements = checkAndUnlockAchievements();

    res.status(201).json({ data: { progress: record, pointsEarned: points, newAchievements } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to record progress' });
  }
});

module.exports = router;

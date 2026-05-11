const express = require('express');
const router = express.Router();
const Activity = require('../models/activity');
const WorkoutStep = require('../models/workoutStep');

router.get('/', (req, res) => {
  try {
    const activities = Activity.getAll();
    res.json({ data: activities });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const activity = Activity.getById(req.params.id);
    if (!activity) return res.status(404).json({ error: 'Activity not found' });
    res.json({ data: activity });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch activity' });
  }
});

router.get('/:id/steps', (req, res) => {
  try {
    const activity = Activity.getById(req.params.id);
    if (!activity) return res.status(404).json({ error: 'Activity not found' });
    const steps = WorkoutStep.getByActivityId(req.params.id);
    res.json({ data: steps });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch workout steps' });
  }
});

module.exports = router;

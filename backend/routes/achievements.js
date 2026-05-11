const express = require('express');
const router = express.Router();
const Achievement = require('../models/achievement');

router.get('/', (req, res) => {
  try {
    const achievements = Achievement.getAll();
    res.json({ data: achievements });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch achievements' });
  }
});

module.exports = router;

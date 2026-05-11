const db = require('../db');

const getByActivityId = (activityId) =>
  db
    .prepare('SELECT * FROM workout_steps WHERE activityId = ? ORDER BY stepOrder')
    .all(activityId);

module.exports = { getByActivityId };

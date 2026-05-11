const db = require('../db');

const getAll = () =>
  db.prepare('SELECT * FROM achievements ORDER BY id').all();

const unlock = (id, unlockedAt) =>
  db.prepare('UPDATE achievements SET unlockedAt = ? WHERE id = ? AND unlockedAt IS NULL').run(unlockedAt, id);

module.exports = { getAll, unlock };

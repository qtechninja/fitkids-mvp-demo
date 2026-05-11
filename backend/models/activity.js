const db = require('../db');

const getAll = () =>
  db.prepare('SELECT * FROM activities ORDER BY category, name').all();

const getById = (id) =>
  db.prepare('SELECT * FROM activities WHERE id = ?').get(id);

const getByCategory = (category) =>
  db.prepare('SELECT * FROM activities WHERE category = ? ORDER BY name').all(category);

module.exports = { getAll, getById, getByCategory };

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
// CORS: allow configured frontend, Render domains, and localhost for dev
app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (origin.endsWith('.onrender.com') || origin.includes('localhost')) return cb(null, true);
    if (process.env.FRONTEND_URL && origin === process.env.FRONTEND_URL) return cb(null, true);
    cb(null, true); // permissive for MVP demos
  },
}));
app.use(morgan('dev'));
app.use(express.json());

// Database setup
const db = require('./db');
app.locals.db = db;

// Initialize schema and seed data
require('./models/schema');
require('./models/seed');

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
const activitiesRoutes = require('./routes/activities');
const progressRoutes = require('./routes/progress');
const achievementsRoutes = require('./routes/achievements');

app.use('/api/activities', activitiesRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/achievements', achievementsRoutes);

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

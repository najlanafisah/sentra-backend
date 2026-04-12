require('dotenv').config();
const express = require('express');
const cors = require('cors');
const moodRoutes = require('./routes/moodRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(cors({
  origin: allowedOrigin,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/moods', moodRoutes);

app.get('/', (req, res) => {
  res.send('API Sentra Mood is running... 🚀');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
  Server running on: http://localhost:${PORT}
  Allowed Frontend: ${allowedOrigin}
  `);
});

module.exports = app;

/**
 * FitFocus AI Backend Server
 * Note: This is the source code for the backend. In a live environment,
 * you would run this using 'node server.js'.
 */

import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database for demonstration
let workoutDatabase = [
  
  {
    id: 'srv-101',
    date: new Date().toLocaleDateString(),
    exerciseId: '1',
    exerciseName: 'Running (8km/h)',
    duration: 30,
    weight: 70,
    caloriesBurned: 290
  }
];

// Routes
// 1. GET all workouts
app.get('/api/workout', (req, res) => {
  console.log('GET /api/workout - Fetching all logs');
  res.status(200).json(workoutDatabase);
});

// 2. POST a new workout
app.post('/api/workout', (req, res) => {
  const newWorkout = {
    ...req.body,
    id: `srv-${Math.random().toString(36).substr(2, 5)}`,
    createdAt: new Date().toISOString()
  };
  
  workoutDatabase.unshift(newWorkout);
  console.log('POST /api/workout - Saved new record:', newWorkout.id);
  res.status(201).json(newWorkout);
});

// 3. Health check
app.get('/api/status', (req, res) => {
  res.json({ status: 'online', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`FitFocus Server running on http://localhost:${PORT}`);
});

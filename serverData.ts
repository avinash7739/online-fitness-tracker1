
import { WorkoutLog } from './types';

// This acts as our "Server Database"
export const SERVER_WORKOUT_LOGS: WorkoutLog[] = [
  {
    id: 'srv-1',
    date: '2023-10-20',
    exerciseId: '1',
    exerciseName: 'Running (8km/h)',
    duration: 45,
    weight: 72,
    caloriesBurned: 448
  },
  {
    id: 'srv-2',
    date: '2023-10-18',
    exerciseId: '7',
    exerciseName: 'HIIT Workout',
    duration: 20,
    weight: 72,
    caloriesBurned: 240
  },
  {
    id: 'srv-3',
    date: '2023-10-15',
    exerciseId: '5',
    exerciseName: 'Weightlifting (Heavy)',
    duration: 60,
    weight: 73,
    caloriesBurned: 438
  }
];

export const getStatus = () => ({
  status: 'online',
  database: 'PostgreSQL (Mock)',
  uptime: '14 days, 3 hours',
  lastBackup: '2023-10-25 04:00 AM'
});

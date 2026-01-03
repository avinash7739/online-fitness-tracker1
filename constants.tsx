
import { Exercise } from './types';

export const EXERCISES: Exercise[] = [
  { id: '1', name: 'Running (8km/h)', category: 'Cardio', metValue: 8.3 },
  { id: '2', name: 'Walking (Fast)', category: 'Cardio', metValue: 3.5 },
  { id: '3', name: 'Cycling (Medium)', category: 'Cardio', metValue: 7.5 },
  { id: '4', name: 'Swimming (Laps)', category: 'Cardio', metValue: 8.0 },
  { id: '5', name: 'Weightlifting (Heavy)', category: 'Strength', metValue: 6.0 },
  { id: '6', name: 'Yoga (Vinyasa)', category: 'Flexibility', metValue: 3.0 },
  { id: '7', name: 'HIIT Workout', category: 'HIIT', metValue: 10.0 },
  { id: '8', name: 'Jump Rope', category: 'Cardio', metValue: 12.3 },
  { id: '9', name: 'Stretching', category: 'Flexibility', metValue: 2.3 },
  { id: '10', name: 'Deadlifts', category: 'Strength', metValue: 5.0 },
];

export const APP_THEME = {
  primary: '#22c55e', // green-500
  secondary: '#3b82f6', // blue-500
  accent: '#f59e0b', // amber-500
};


export interface Exercise {
  id: string;
  name: string;
  category: 'Cardio' | 'Strength' | 'Flexibility' | 'HIIT';
  metValue: number; // Metabolic Equivalent of Task
}

export interface WorkoutLog {
  id: string;
  date: string;
  exerciseId: string;
  exerciseName: string;
  duration: number; // in minutes
  weight: number; // weight at the time in kg
  caloriesBurned: number;
}

export interface UserProfile {
  name: string;
  weight: number; // kg
  height: number; // cm
  isLoggedIn: boolean;
}

export interface BMIInfo {
  bmi: number;
  category: string;
  color: string;
}

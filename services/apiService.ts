
import { WorkoutLog } from '../types';

/**
 * In this preview environment, we simulate the fetch calls to the 
 * server.js backend to ensure the app stays interactive.
 */

const API_BASE = '/api/workout';

// Simulated database for the frontend preview
let mockRemoteDb: WorkoutLog[] = JSON.parse(localStorage.getItem('fitfocus_remote_mock') || '[]');

export const apiService = {
  /**
   * GET /api/workout
   */
  async fetchWorkouts(): Promise<WorkoutLog[]> {
    console.log(`FETCH: GET ${API_BASE}`);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // In a real environment, this would be:
    // const res = await fetch(API_BASE);
    // return res.json();
    
    return mockRemoteDb;
  },

  /**
   * POST /api/workout
   */
  async saveWorkout(workout: Omit<WorkoutLog, 'id'>): Promise<WorkoutLog> {
    console.log(`FETCH: POST ${API_BASE}`, workout);
    await new Promise(resolve => setTimeout(resolve, 800));

    const newEntry: WorkoutLog = {
      ...workout,
      id: `api-${Math.random().toString(36).substr(2, 5)}`
    };

    mockRemoteDb = [newEntry, ...mockRemoteDb];
    localStorage.setItem('fitfocus_remote_mock', JSON.stringify(mockRemoteDb));
    
    return newEntry;
  }
};

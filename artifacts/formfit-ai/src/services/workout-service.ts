import { Workout } from '@/types';
import { mockWorkouts } from '@/services/mock/workout-data';

class WorkoutService {
  async getWorkouts(): Promise<Workout[]> {
    // TODO: Replace with actual API call
    // return request<Workout[]>('/workouts');
    return mockWorkouts;
  }

  async getWorkoutById(id: string): Promise<Workout | undefined> {
    // TODO: Replace with actual API call
    // return request<Workout>(`/workouts/${id}`);
    return mockWorkouts.find((w) => w.id === id);
  }
}

export const workoutService = new WorkoutService();

import { Exercise } from '@/types';
import { mockExercises } from '@/services/mock/exercise-data';

class ExerciseService {
  async getExercises(): Promise<Exercise[]> {
    // TODO: Replace with actual API call
    // return request<Exercise[]>('/exercises');
    return mockExercises;
  }

  async getExerciseById(id: string): Promise<Exercise | undefined> {
    // TODO: Replace with actual API call
    // return request<Exercise>(`/exercises/${id}`);
    return mockExercises.find((ex) => ex.id === id);
  }

  async getExercisesByMuscle(muscle: string): Promise<Exercise[]> {
    // TODO: Replace with actual API call
    // return request<Exercise[]>(`/exercises?muscle=${muscle}`);
    return mockExercises.filter((ex) => ex.muscle === muscle);
  }
}

export const exerciseService = new ExerciseService();

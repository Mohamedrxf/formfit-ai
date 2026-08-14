import { MuscleGroup } from '@/types';
import { mockMuscles } from '@/services/mock/muscle-data';

class MuscleService {
  async getMuscles(): Promise<MuscleGroup[]> {
    // TODO: Replace with actual API call
    // return request<MuscleGroup[]>('/muscles');
    return mockMuscles;
  }

  async getMuscleById(id: string): Promise<MuscleGroup | undefined> {
    // TODO: Replace with actual API call
    // return request<MuscleGroup>(`/muscles/${id}`);
    return mockMuscles.find((m) => m.id === id);
  }
}

export const muscleService = new MuscleService();

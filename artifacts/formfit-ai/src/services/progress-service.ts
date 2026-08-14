import { Achievement } from '@/types';
import { mockProgressData, mockAchievements } from '@/services/mock/progress-data';

class ProgressService {
  async getProgressData(): Promise<number[]> {
    // TODO: Replace with actual API call
    // return request<number[]>('/progress/data');
    return mockProgressData;
  }

  async getAchievements(): Promise<Achievement[]> {
    // TODO: Replace with actual API call
    // return request<Achievement[]>('/progress/achievements');
    return mockAchievements;
  }
}

export const progressService = new ProgressService();

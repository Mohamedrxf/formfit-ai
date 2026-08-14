import { FitnessProfile } from '@/types';
import { mockProfile } from '@/services/mock/profile-data';

class UserService {
  async getProfile(): Promise<FitnessProfile> {
    // TODO: Replace with actual API call
    // return request<FitnessProfile>('/user/profile');
    return mockProfile;
  }

  async updateProfile(data: Partial<FitnessProfile>): Promise<FitnessProfile> {
    // TODO: Replace with actual API call
    // return request<FitnessProfile>('/user/profile', { method: 'PUT', body: JSON.stringify(data) });
    return { ...mockProfile, ...data };
  }
}

export const userService = new UserService();

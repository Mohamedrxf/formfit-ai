import { create } from 'zustand';
import { FitnessProfile } from '@/types';
import { mockProfile } from '@/services/mock/profile-data';

interface UserState {
  profile: FitnessProfile | null;
  isLoading: boolean;
  error: string | null;
  setProfile: (profile: FitnessProfile) => void;
  updateProfile: (updates: Partial<FitnessProfile>) => void;
  loadProfile: () => Promise<void>;
  clearError: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  profile: mockProfile,
  isLoading: false,
  error: null,
  setProfile: (profile) => set({ profile }),
  updateProfile: (updates) =>
    set((state) => ({
      profile: state.profile ? { ...state.profile, ...updates } : null,
    })),
  loadProfile: async () => {
    set({ isLoading: true, error: null });
    try {
      // TODO: Replace with actual API call
      // const profile = await userService.getProfile();
      // set({ profile, isLoading: false });
      set({ profile: mockProfile, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load profile',
        isLoading: false,
      });
    }
  },
  clearError: () => set({ error: null }),
}));

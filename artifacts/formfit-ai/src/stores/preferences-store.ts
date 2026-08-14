import { create } from 'zustand';

interface PreferencesState {
  theme: 'light' | 'dark' | 'system';
  notificationsEnabled: boolean;
  soundEnabled: boolean;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  toggleNotifications: () => void;
  toggleSound: () => void;
}

export const usePreferencesStore = create<PreferencesState>((set) => ({
  theme: 'system',
  notificationsEnabled: true,
  soundEnabled: true,
  setTheme: (theme) => set({ theme }),
  toggleNotifications: () =>
    set((state) => ({ notificationsEnabled: !state.notificationsEnabled })),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
}));

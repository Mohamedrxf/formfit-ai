import { create } from 'zustand';
import { Workout } from '@/types';

interface WorkoutState {
  currentWorkout: Workout | null;
  isActive: boolean;
  startTime: Date | null;
  setWorkout: (workout: Workout) => void;
  startWorkout: (workout: Workout) => void;
  endWorkout: () => void;
  clearWorkout: () => void;
}

export const useWorkoutStore = create<WorkoutState>((set) => ({
  currentWorkout: null,
  isActive: false,
  startTime: null,
  setWorkout: (workout) => set({ currentWorkout: workout }),
  startWorkout: (workout) =>
    set({
      currentWorkout: workout,
      isActive: true,
      startTime: new Date(),
    }),
  endWorkout: () =>
    set({
      isActive: false,
      startTime: null,
    }),
  clearWorkout: () =>
    set({
      currentWorkout: null,
      isActive: false,
      startTime: null,
    }),
}));

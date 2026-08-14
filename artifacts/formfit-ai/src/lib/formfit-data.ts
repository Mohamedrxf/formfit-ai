// DEPRECATED: This file is maintained for backward compatibility
// New code should import from the organized structure:
// - Types: @/types
// - Constants: @/constants
// - Mock Data: @/services/mock

import { Exercise } from '@/types';
import { NAV_ITEMS } from '@/constants/navigation';
import { mockProfileUI } from '@/services/mock/profile-data';
import { mockWorkouts } from '@/services/mock/workout-data';
import { mockExercises } from '@/services/mock/exercise-data';
import { mockMeals } from '@/services/mock/nutrition-data';
import { mockMuscles } from '@/services/mock/muscle-data';
import { mockProgressData, mockAchievements } from '@/services/mock/progress-data';

// Re-export for backward compatibility
export type { Exercise };
export const profile = mockProfileUI;
export const navItems = NAV_ITEMS;
export const workouts = mockWorkouts;
export const exercises = mockExercises;
export const meals = mockMeals;
export const muscles = mockMuscles;
export const progressData = mockProgressData;
export const achievements = mockAchievements;

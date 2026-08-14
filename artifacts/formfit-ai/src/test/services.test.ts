import { describe, it, expect } from 'vitest';
import { exerciseService } from '../services/exercise-service';
import { workoutService } from '../services/workout-service';

describe('Services', () => {
  describe('exerciseService', () => {
    it('should return exercises', async () => {
      const exercises = await exerciseService.getExercises();
      expect(Array.isArray(exercises)).toBe(true);
      expect(exercises.length).toBeGreaterThan(0);
    });

    it('should return exercise by id', async () => {
      const exercise = await exerciseService.getExerciseById('barbell-bench');
      expect(exercise).toBeDefined();
      expect(exercise?.id).toBe('barbell-bench');
    });

    it('should return undefined for non-existent exercise', async () => {
      const exercise = await exerciseService.getExerciseById('non-existent');
      expect(exercise).toBeUndefined();
    });
  });

  describe('workoutService', () => {
    it('should return workouts', async () => {
      const workouts = await workoutService.getWorkouts();
      expect(Array.isArray(workouts)).toBe(true);
      expect(workouts.length).toBeGreaterThan(0);
    });

    it('should return workout by id', async () => {
      const workout = await workoutService.getWorkoutById('upper-strength');
      expect(workout).toBeDefined();
      expect(workout?.id).toBe('upper-strength');
    });
  });
});

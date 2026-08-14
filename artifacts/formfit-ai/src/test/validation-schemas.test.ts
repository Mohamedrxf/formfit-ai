import { describe, it, expect } from 'vitest';
import { profileSchema, assessmentSchema, mealLogSchema } from '../utils/validation-schemas';

describe('Validation Schemas', () => {
  describe('profileSchema', () => {
    it('should validate valid profile data', () => {
      const validData = {
        goal: 'Build muscle',
        level: 'Intermediate',
        daysPerWeek: 5,
        minutesPerSession: 60,
        diet: 'High protein',
        weight: '75 kg',
        height: '180 cm',
      };
      expect(profileSchema.parse(validData)).toEqual(validData);
    });

    it('should reject invalid level', () => {
      const invalidData = {
        goal: 'Build muscle',
        level: 'Invalid',
        daysPerWeek: 5,
        minutesPerSession: 60,
        diet: 'High protein',
        weight: '75 kg',
        height: '180 cm',
      };
      expect(() => profileSchema.parse(invalidData)).toThrow();
    });

    it('should reject days outside range', () => {
      const invalidData = {
        goal: 'Build muscle',
        level: 'Intermediate',
        daysPerWeek: 10,
        minutesPerSession: 60,
        diet: 'High protein',
        weight: '75 kg',
        height: '180 cm',
      };
      expect(() => profileSchema.parse(invalidData)).toThrow();
    });
  });

  describe('assessmentSchema', () => {
    it('should validate valid assessment data', () => {
      const validData = {
        fitnessLevel: 'Beginner',
        primaryGoal: 'strength',
        availableDays: ['Monday', 'Wednesday', 'Friday'],
        sessionDuration: 60,
        equipment: ['Dumbbells', 'Barbell'],
      };
      expect(assessmentSchema.parse(validData)).toEqual(validData);
    });

    it('should require at least one available day', () => {
      const invalidData = {
        fitnessLevel: 'Beginner',
        primaryGoal: 'strength',
        availableDays: [],
        sessionDuration: 60,
        equipment: ['Dumbbells'],
      };
      expect(() => assessmentSchema.parse(invalidData)).toThrow();
    });
  });

  describe('mealLogSchema', () => {
    it('should validate valid meal data', () => {
      const validData = {
        mealType: 'Lunch',
        name: 'Chicken salad',
        time: '12:30',
        calories: 500,
        protein: 30,
      };
      expect(mealLogSchema.parse(validData)).toEqual(validData);
    });

    it('should reject invalid time format', () => {
      const invalidData = {
        mealType: 'Lunch',
        name: 'Chicken salad',
        time: '12:30:45',
        calories: 500,
        protein: 30,
      };
      expect(() => mealLogSchema.parse(invalidData)).toThrow();
    });

    it('should reject negative calories', () => {
      const invalidData = {
        mealType: 'Lunch',
        name: 'Chicken salad',
        time: '12:30',
        calories: -100,
        protein: 30,
      };
      expect(() => mealLogSchema.parse(invalidData)).toThrow();
    });
  });
});

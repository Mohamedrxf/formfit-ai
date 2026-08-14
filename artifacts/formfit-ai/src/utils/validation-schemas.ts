import { z } from 'zod';

// Profile validation schema
export const profileSchema = z.object({
  goal: z.string().min(1, 'Goal is required'),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced'], {
    errorMap: () => ({ message: 'Please select a valid experience level' }),
  }),
  daysPerWeek: z.number().min(1).max(7, 'Days per week must be between 1 and 7'),
  minutesPerSession: z
    .number()
    .min(10)
    .max(180, 'Session duration must be between 10 and 180 minutes'),
  diet: z.string().min(1, 'Diet preference is required'),
  weight: z.string().min(1, 'Weight is required'),
  height: z.string().min(1, 'Height is required'),
});

export type ProfileFormData = z.infer<typeof profileSchema>;

// Assessment validation schema
export const assessmentSchema = z.object({
  fitnessLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  primaryGoal: z.enum(['strength', 'hypertrophy', 'endurance', 'weight-loss', 'general-fitness']),
  availableDays: z.array(z.string()).min(1, 'Select at least one day'),
  sessionDuration: z.number().min(10).max(180),
  equipment: z.array(z.string()),
  limitations: z.array(z.string()).optional(),
  previousInjuries: z.array(z.string()).optional(),
});

export type AssessmentFormData = z.infer<typeof assessmentSchema>;

// Workout logging schema
export const workoutLogSchema = z.object({
  workoutId: z.string().min(1, 'Workout ID is required'),
  startTime: z.date(),
  endTime: z.date(),
  exercises: z.array(
    z.object({
      exerciseId: z.string(),
      sets: z.array(
        z.object({
          setNumber: z.number(),
          reps: z.number().optional(),
          weight: z.number().optional(),
          duration: z.number().optional(),
          completed: z.boolean(),
        })
      ),
    })
  ),
  notes: z.string().optional(),
  rating: z.number().min(1).max(5).optional(),
});

export type WorkoutLogFormData = z.infer<typeof workoutLogSchema>;

// Nutrition logging schema
export const mealLogSchema = z.object({
  mealType: z.enum(['Breakfast', 'Lunch', 'Snack', 'Dinner']),
  name: z.string().min(1, 'Meal name is required'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Time must be in HH:MM format'),
  calories: z.number().min(0, 'Calories must be positive'),
  protein: z.number().min(0, 'Protein must be positive'),
  description: z.string().optional(),
});

export type MealLogFormData = z.infer<typeof mealLogSchema>;

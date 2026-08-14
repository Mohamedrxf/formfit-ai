// Domain Types for FORMFIT AI
// These types are designed with future database/API implementation in mind

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  initials: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FitnessProfile {
  userId: string;
  goal: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  daysPerWeek: number;
  minutesPerSession: number;
  diet: string;
  weight: string;
  height: string;
  streak: number;
  joined: string;
}

export interface Goal {
  id: string;
  name: string;
  description: string;
  category: 'strength' | 'hypertrophy' | 'endurance' | 'weight-loss' | 'general-fitness';
}

export interface Exercise {
  id: string;
  name: string;
  category: 'Strength' | 'Hypertrophy' | 'Prehab' | 'Conditioning';
  muscle: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  equipment: string;
  duration: string;
  cue: string;
  description: string;
  sets: string;
  imageTone: string;
}

export interface MuscleGroup {
  id: string;
  name: string;
  group: 'Upper body' | 'Lower body' | 'Trunk';
  volume: string;
  trend: string;
  color: string;
  exercises: string[];
}

export interface Workout {
  id: string;
  day: string;
  title: string;
  focus: string;
  duration: string;
  volume: string;
  status: 'complete' | 'rest' | 'next' | 'upcoming';
  color: string;
  exercises?: WorkoutExercise[];
}

export interface WorkoutExercise {
  exerciseId: string;
  order: number;
  sets: WorkoutSet[];
}

export interface WorkoutSet {
  setNumber: number;
  reps?: number;
  weight?: number;
  duration?: number;
  restSeconds?: number;
  completed: boolean;
}

export interface Meal {
  time: string;
  type: 'Breakfast' | 'Lunch' | 'Snack' | 'Dinner';
  name: string;
  detail: string;
  kcal: number;
  protein: number;
}

export interface NutritionPlan {
  userId: string;
  meals: Meal[];
  dailyCalories: number;
  dailyProtein: number;
}

export interface ProgressRecord {
  date: Date;
  value: number;
  type: 'volume' | 'weight' | 'strength' | 'endurance';
}

export interface Assessment {
  userId: string;
  id: string;
  date: Date;
  responses: Record<string, any>;
  results: {
    level: string;
    goals: string[];
    limitations: string[];
  };
}

export interface AIConversation {
  userId: string;
  id: string;
  exerciseId?: string;
  messages: AIMessage[];
  createdAt: Date;
  updatedAt: Date;
}

export interface AIMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface NavItem {
  href: string;
  label: string;
  icon: string;
  accent?: boolean;
}

export interface Achievement {
  title: string;
  date: string;
  icon: string;
}

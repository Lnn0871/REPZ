export type AppRoute =
  | 'today'
  | 'workouts'
  | 'body'
  | 'diet'
  | 'settings'
  | 'player'
  | 'quick-log';

export type WorkoutCategory = 'all' | 'sculpt' | 'strength' | 'cardio' | 'balanced';

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export type GenderOption = 'female' | 'male' | 'other';

export type BodyPeriod = 'week' | 'month' | 'quarter';

export type QuickLogTab = 'diet' | 'weight';

export interface ExerciseStep {
  id: string;
  title: string;
  focusTag: string;
  durationSec: number;
  instructions: string[];
}

export interface WorkoutProgram {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<WorkoutCategory, 'all'>;
  categoryLabel: string;
  durationMin: number;
  kcal: number;
  image: string;
  description: string;
  exercises: ExerciseStep[];
}

export interface MealEntry {
  id: string;
  mealType: MealType;
  name: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  createdAt: string;
}

export interface WeightLogPoint {
  label: string;
  weight: number;
  bodyFat?: number;
  waistCm?: number;
  note?: string;
}

export interface UserProfile {
  name: string;
  gender: GenderOption;
  age: number;
  heightCm: number;
  startWeight: number;
  currentWeight: number;
  goalWeight: number;
  bodyFat: number;
  goalBodyFat: number;
  skeletalMuscle: number;
  waistCm: number;
  weeklyWorkoutTarget: number;
  dailyKcalTarget: number;
  dailyWaterTargetMl: number;
  proteinTargetG: number;
  carbsTargetG: number;
  fatTargetG: number;
  workoutReminder: boolean;
  waterReminder: boolean;
}

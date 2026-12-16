import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AppRoute,
  BodyPeriod,
  MealEntry,
  QuickLogTab,
  UserProfile,
  WeightLogPoint,
  WorkoutCategory,
} from '../types';
import { WORKOUT_PROGRAMS } from '../data/workoutsData';

interface FitnessPersistedState {
  profile: UserProfile;
  streakDays: number;
  weeklyWorkoutsCompleted: number;
  waterIntakeMl: number;
  meals: MealEntry[];
  weightLogs: {
    week: WeightLogPoint[];
    month: WeightLogPoint[];
    quarter: WeightLogPoint[];
  };
}

interface FitnessContextValue extends FitnessPersistedState {
  route: AppRoute;
  navigate: (to: AppRoute, options?: {
    workoutId?: string;
    workoutFilter?: WorkoutCategory;
    quickLogTab?: QuickLogTab;
    backRoute?: AppRoute;
    prefillMeal?: { name: string; kcal: number; protein: number; carbs: number; fat: number; mealType?: MealEntry['mealType'] };
  }) => void;
  activeWorkoutId: string;
  workoutFilter: WorkoutCategory;
  setWorkoutFilter: (filter: WorkoutCategory) => void;
  quickLogTab: QuickLogTab;
  setQuickLogTab: (tab: QuickLogTab) => void;
  backRoute: AppRoute;
  prefillMeal: { name: string; kcal: number; protein: number; carbs: number; fat: number; mealType?: MealEntry['mealType'] } | null;
  clearPrefillMeal: () => void;
  addWater: (ml: number) => void;
  addMeal: (meal: Omit<MealEntry, 'id' | 'createdAt'>) => void;
  removeMeal: (id: string) => void;
  logWeight: (payload: { weight: number; bodyFat: number; waistCm: number; note: string }) => void;
  completeWorkout: (workoutId: string) => void;
  updateProfile: (next: UserProfile) => void;
  totalKcalConsumed: number;
  remainingKcal: number;
  macrosTotals: { protein: number; carbs: number; fat: number };
  bmiValue: number;
  bmiStatusLabel: string;
  weightDeltaWeek: number;
  goalProgressPercent: number;
  getChartData: (period: BodyPeriod) => {
    points: WeightLogPoint[];
    startLabel: string;
    endLabel: string;
    xAxisLabels: string[];
  };
}

const STORAGE_KEY = 'pinkpulse_fitness_state_v1';

const DEFAULT_STATE: FitnessPersistedState = {
  profile: {
    name: '賴nn',
    gender: 'female',
    age: 26,
    heightCm: 164,
    startWeight: 61.0,
    currentWeight: 55.8,
    goalWeight: 53.0,
    bodyFat: 22.4,
    goalBodyFat: 20.0,
    skeletalMuscle: 23.6,
    waistCm: 66.5,
    weeklyWorkoutTarget: 4,
    dailyKcalTarget: 1600,
    dailyWaterTargetMl: 2000,
    proteinTargetG: 100,
    carbsTargetG: 160,
    fatTargetG: 50,
    workoutReminder: true,
    waterReminder: true,
  },
  streakDays: 7,
  weeklyWorkoutsCompleted: 3,
  waterIntakeMl: 1650,
  meals: [
    {
      id: 'meal-1',
      mealType: 'breakfast',
      name: '希臘優格莓果燕麥',
      kcal: 380,
      protein: 24,
      carbs: 42,
      fat: 12,
      createdAt: '08:30',
    },
    {
      id: 'meal-2',
      mealType: 'lunch',
      name: '香煎鮭魚花椰菜飯',
      kcal: 560,
      protein: 38,
      carbs: 75,
      fat: 20,
      createdAt: '12:45',
    },
    {
      id: 'meal-3',
      mealType: 'snack',
      name: '無糖豆漿蛋白飲',
      kcal: 180,
      protein: 20,
      carbs: 8,
      fat: 6,
      createdAt: '16:15',
    },
  ],
  weightLogs: {
    week: [
      { label: '週一', weight: 56.2 },
      { label: '週二', weight: 56.1 },
      { label: '週三', weight: 56.0 },
      { label: '週四', weight: 55.9 },
      { label: '週五', weight: 55.9 },
      { label: '週六', weight: 55.8 },
      { label: '週日', weight: 55.8 },
    ],
    month: [
      { label: '第1週', weight: 57.1 },
      { label: '第2週', weight: 56.8 },
      { label: '第3週', weight: 56.5 },
      { label: '第4週', weight: 56.3 },
      { label: '第5週', weight: 56.0 },
      { label: '第6週', weight: 55.9 },
      { label: '本週', weight: 55.8 },
    ],
    quarter: [
      { label: '9月', weight: 58.9 },
      { label: '9月中', weight: 58.3 },
      { label: '10月', weight: 57.7 },
      { label: '10月中', weight: 57.2 },
      { label: '11月', weight: 56.7 },
      { label: '11月中', weight: 56.2 },
      { label: '現在', weight: 55.8 },
    ],
  },
};

function loadInitialState(): FitnessPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<FitnessPersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: {
        ...DEFAULT_STATE.profile,
        ...(parsed.profile ?? {}),
      },
      weightLogs: {
        ...DEFAULT_STATE.weightLogs,
        ...(parsed.weightLogs ?? {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const FitnessContext = createContext<FitnessContextValue | null>(null);

export const FitnessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<FitnessPersistedState>(loadInitialState);
  const [route, setRoute] = useState<AppRoute>('today');
  const [activeWorkoutId, setActiveWorkoutId] = useState<string>(WORKOUT_PROGRAMS[0].id);
  const [workoutFilter, setWorkoutFilter] = useState<WorkoutCategory>('all');
  const [quickLogTab, setQuickLogTab] = useState<QuickLogTab>('diet');
  const [backRoute, setBackRoute] = useState<AppRoute>('diet');
  const [prefillMeal, setPrefillMeal] = useState<{
    name: string;
    kcal: number;
    protein: number;
    carbs: number;
    fat: number;
    mealType?: MealEntry['mealType'];
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const navigate: FitnessContextValue['navigate'] = (to, options) => {
    if (options?.workoutId) setActiveWorkoutId(options.workoutId);
    if (options?.workoutFilter !== undefined) setWorkoutFilter(options.workoutFilter);
    if (options?.quickLogTab) setQuickLogTab(options.quickLogTab);
    if (options?.backRoute) setBackRoute(options.backRoute);
    if (options?.prefillMeal) setPrefillMeal(options.prefillMeal);
    setRoute(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addWater = (ml: number) => {
    setState((prev) => ({
      ...prev,
      waterIntakeMl: prev.waterIntakeMl + ml,
    }));
  };

  const addMeal = (meal: Omit<MealEntry, 'id' | 'createdAt'>) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const newEntry: MealEntry = {
      ...meal,
      id: `meal-${Date.now()}`,
      createdAt: `${hh}:${mm}`,
    };
    setState((prev) => ({
      ...prev,
      meals: [...prev.meals, newEntry],
    }));
  };

  const removeMeal = (id: string) => {
    setState((prev) => ({
      ...prev,
      meals: prev.meals.filter((m) => m.id !== id),
    }));
  };

  const logWeight = (payload: { weight: number; bodyFat: number; waistCm: number; note: string }) => {
    setState((prev) => {
      const nextWeek = [...prev.weightLogs.week];
      nextWeek[nextWeek.length - 1] = {
        ...nextWeek[nextWeek.length - 1],
        weight: payload.weight,
        bodyFat: payload.bodyFat,
        waistCm: payload.waistCm,
        note: payload.note,
      };
      const nextMonth = [...prev.weightLogs.month];
      nextMonth[nextMonth.length - 1] = {
        ...nextMonth[nextMonth.length - 1],
        weight: payload.weight,
      };
      const nextQuarter = [...prev.weightLogs.quarter];
      nextQuarter[nextQuarter.length - 1] = {
        ...nextQuarter[nextQuarter.length - 1],
        weight: payload.weight,
      };

      return {
        ...prev,
        profile: {
          ...prev.profile,
          currentWeight: payload.weight,
          bodyFat: payload.bodyFat,
          waistCm: payload.waistCm,
        },
        weightLogs: {
          week: nextWeek,
          month: nextMonth,
          quarter: nextQuarter,
        },
      };
    });
  };

  const completeWorkout = (_workoutId: string) => {
    setState((prev) => ({
      ...prev,
      weeklyWorkoutsCompleted: prev.weeklyWorkoutsCompleted + 1,
      streakDays: prev.streakDays + (prev.weeklyWorkoutsCompleted === 3 ? 1 : 0),
    }));
  };

  const updateProfile = (next: UserProfile) => {
    setState((prev) => {
      const nextWeek = [...prev.weightLogs.week];
      nextWeek[nextWeek.length - 1] = {
        ...nextWeek[nextWeek.length - 1],
        weight: next.currentWeight,
      };
      return {
        ...prev,
        profile: next,
        weightLogs: {
          ...prev.weightLogs,
          week: nextWeek,
        },
      };
    });
  };

  const totalKcalConsumed = useMemo(
    () => state.meals.reduce((acc, m) => acc + m.kcal, 0),
    [state.meals]
  );

  const remainingKcal = state.profile.dailyKcalTarget - totalKcalConsumed;

  const macrosTotals = useMemo(
    () =>
      state.meals.reduce(
        (acc, m) => ({
          protein: acc.protein + m.protein,
          carbs: acc.carbs + m.carbs,
          fat: acc.fat + m.fat,
        }),
        { protein: 0, carbs: 0, fat: 0 }
      ),
    [state.meals]
  );

  const bmiValue = useMemo(() => {
    const hMeters = state.profile.heightCm / 100;
    if (hMeters <= 0) return 0;
    return +(state.profile.currentWeight / (hMeters * hMeters)).toFixed(1);
  }, [state.profile.currentWeight, state.profile.heightCm]);

  const bmiStatusLabel = useMemo(() => {
    if (bmiValue < 18.5) return '體重過輕';
    if (bmiValue < 24) return '健康理想範圍';
    if (bmiValue < 27) return '輕度過重';
    return '需要注意範圍';
  }, [bmiValue]);

  const weightDeltaWeek = useMemo(() => {
    const week = state.weightLogs.week;
    if (week.length < 2) return 0;
    return +(week[week.length - 1].weight - week[0].weight).toFixed(1);
  }, [state.weightLogs.week]);

  const goalProgressPercent = useMemo(() => {
    const totalToLose = state.profile.startWeight - state.profile.goalWeight;
    if (totalToLose <= 0) return 100;
    const lost = state.profile.startWeight - state.profile.currentWeight;
    return Math.min(100, Math.max(0, Math.round((lost / totalToLose) * 100)));
  }, [state.profile.startWeight, state.profile.currentWeight, state.profile.goalWeight]);

  const getChartData = (period: BodyPeriod) => {
    const points = state.weightLogs[period];
    const startW = points[0]?.weight ?? state.profile.currentWeight;
    const endW = points[points.length - 1]?.weight ?? state.profile.currentWeight;
    const xAxisLabels =
      period === 'week'
        ? ['週一', '週三', '週五', '週日']
        : period === 'month'
          ? ['第1週', '第3週', '第5週', '本週']
          : ['9月', '10月', '11月', '現在'];
    return {
      points,
      startLabel: startW.toFixed(1),
      endLabel: endW.toFixed(1),
      xAxisLabels,
    };
  };

  return (
    <FitnessContext.Provider
      value={{
        ...state,
        route,
        navigate,
        activeWorkoutId,
        workoutFilter,
        setWorkoutFilter,
        quickLogTab,
        setQuickLogTab,
        backRoute,
        prefillMeal,
        clearPrefillMeal: () => setPrefillMeal(null),
        addWater,
        addMeal,
        removeMeal,
        logWeight,
        completeWorkout,
        updateProfile,
        totalKcalConsumed,
        remainingKcal,
        macrosTotals,
        bmiValue,
        bmiStatusLabel,
        weightDeltaWeek,
        goalProgressPercent,
        getChartData,
      }}
    >
      {children}
    </FitnessContext.Provider>
  );
};

export function useFitness(): FitnessContextValue {
  const ctx = useContext(FitnessContext);
  if (!ctx) throw new Error('useFitness must be used within FitnessProvider');
  return ctx;
}

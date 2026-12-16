import React from 'react';
import {
  Dumbbell,
  Flame,
  Flower2,
  Play,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { SafeImage } from '../components/SafeImage';
import { useFitness } from '../context/FitnessContext';
import { WORKOUT_PROGRAMS } from '../data/workoutsData';
import { WorkoutCategory } from '../types';

export const TodayOverviewScreen: React.FC = () => {
  const {
    profile,
    navigate,
    totalKcalConsumed,
    remainingKcal,
    weeklyWorkoutsCompleted,
    waterIntakeMl,
    weightDeltaWeek,
  } = useFitness();

  const heroWorkout = WORKOUT_PROGRAMS[0];
  const kcalPct = Math.min(
    100,
    Math.round((totalKcalConsumed / Math.max(1, profile.dailyKcalTarget)) * 100)
  );
  const workoutPct = Math.min(
    100,
    Math.round((weeklyWorkoutsCompleted / Math.max(1, profile.weeklyWorkoutTarget)) * 100)
  );
  const waterPct = Math.min(
    100,
    Math.round((waterIntakeMl / Math.max(1, profile.dailyWaterTargetMl)) * 100)
  );

  const focusItems: Array<{
    category: Exclude<WorkoutCategory, 'all'>;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    iconColor: string;
  }> = [
    {
      category: 'sculpt',
      title: '曲線雕塑',
      subtitle: '核心 · 蜜桃臀',
      icon: Sparkles,
      iconColor: 'text-dark-primary',
    },
    {
      category: 'strength',
      title: '重訓肌力',
      subtitle: '啞鈴 · 壺鈴',
      icon: Dumbbell,
      iconColor: 'text-dark-primary',
    },
    {
      category: 'cardio',
      title: '有氧燃脂',
      subtitle: 'HIIT · 拳擊有氧',
      icon: Flame,
      iconColor: 'text-accent',
    },
    {
      category: 'balanced',
      title: '均衡健康',
      subtitle: '伸展 · 活動度',
      icon: Flower2,
      iconColor: 'text-dark-tertiary',
    },
  ];

  return (
    <AppLayout pageTitle={`嗨，${profile.name}！`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
        {/* Hero Coach Recommendation Card */}
        <article className="lg:col-span-7 bg-dark-surface-variant rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="relative h-40 lg:h-52 w-full overflow-hidden">
            <SafeImage
              src={heroWorkout.image}
              alt="美式皮拉提斯核心雕塑訓練"
              fallbackTitle={heroWorkout.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-primary-container text-dark-on-primary-container">
              <Sparkles className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span className="font-label text-xs font-semibold">今日教練推薦</span>
            </div>
          </div>
          <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
            <header className="flex flex-col gap-1">
              <h2 className="font-title text-lg font-bold text-dark-on-surface text-balance">
                {heroWorkout.title}
              </h2>
              <p className="font-body text-sm text-dark-on-surface-variant text-pretty">
                {heroWorkout.description}
              </p>
            </header>
            <footer className="flex items-center justify-between gap-3 pt-2">
              <span className="font-mono text-xs text-dark-on-surface-variant tabular-nums">
                {heroWorkout.durationMin} MIN · {heroWorkout.kcal} KCAL
              </span>
              <button
                type="button"
                onClick={() =>
                  navigate('player', { workoutId: heroWorkout.id, backRoute: 'today' })
                }
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-full bg-dark-primary text-dark-on-primary shadow-sm hover:bg-dark-primary-container hover:text-dark-on-primary-container active:scale-95 transition-all duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span className="font-label text-sm font-semibold whitespace-nowrap">開始推薦</span>
              </button>
            </footer>
          </div>
        </article>

        {/* Right Column on Desktop: Summary + Weekly Goal */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md justify-between">
          {/* 2-Column Body & Calorie Summary Cards */}
          <section className="grid grid-cols-2 gap-3 items-stretch" aria-label="今日身體與飲食摘要">
            <button
              type="button"
              onClick={() => navigate('body')}
              className="text-left bg-dark-surface-container-low rounded-xl p-gutter-md shadow-sm flex flex-col justify-between gap-3 h-full hover:bg-dark-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <div className="flex items-center justify-between gap-1 w-full">
                <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
                  目前體重
                </span>
                <span className="font-label text-[11px] font-medium text-dark-tertiary bg-dark-surface-container-high px-2 py-0.5 rounded-full tabular-nums">
                  {weightDeltaWeek > 0 ? `+${weightDeltaWeek.toFixed(1)}` : weightDeltaWeek.toFixed(1)} kg
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="font-mono text-2xl font-bold text-dark-on-surface tabular-nums">
                  {profile.currentWeight.toFixed(1)}{' '}
                  <span className="font-body text-sm font-normal text-dark-on-surface-variant">kg</span>
                </p>
                <p className="font-body text-xs text-dark-on-surface-variant tabular-nums">
                  體脂 {profile.bodyFat.toFixed(1)}% · 目標 {profile.goalWeight.toFixed(1)}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('diet')}
              className="text-left bg-dark-surface-container-low rounded-xl p-gutter-md shadow-sm flex flex-col justify-between gap-3 h-full hover:bg-dark-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <div className="flex items-center justify-between gap-1 w-full">
                <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
                  今日剩餘熱量
                </span>
                <Utensils className="w-4 h-4 text-accent" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5 w-full">
                <p className="font-mono text-2xl font-bold text-dark-on-surface tabular-nums">
                  {remainingKcal.toLocaleString()}{' '}
                  <span className="font-body text-sm font-normal text-dark-on-surface-variant">
                    kcal
                  </span>
                </p>
                <div className="w-full h-2 rounded-full bg-dark-surface-container-high overflow-hidden">
                  <div
                    className="h-full rounded-full bg-dark-primary transition-all duration-300"
                    style={{ width: `${kcalPct}%` }}
                  />
                </div>
                <p className="font-body text-xs text-dark-on-surface-variant tabular-nums">
                  已攝取 {totalKcalConsumed.toLocaleString()} / {profile.dailyKcalTarget.toLocaleString()}
                </p>
              </div>
            </button>
          </section>

          {/* Weekly Goal Progress Card */}
          <article className="bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3 flex-1 justify-center">
            <header className="flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <h2 className="font-title text-base font-bold text-dark-on-surface">
                  本週紀錄目標
                </h2>
                <p className="font-body text-sm text-dark-on-surface-variant">
                  每週 {profile.weeklyWorkoutTarget} 次訓練 · 每日飲水{' '}
                  {profile.dailyWaterTargetMl.toLocaleString()} ml
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('body')}
                className="font-label text-xs font-semibold text-dark-primary hover:underline whitespace-nowrap min-h-[40px] px-1"
              >
                查看全部
              </button>
            </header>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-dark-surface-container-high rounded-lg p-3 flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
                    運動打卡
                  </span>
                  <span className="font-mono text-xs text-dark-primary tabular-nums">
                    {weeklyWorkoutsCompleted} / {profile.weeklyWorkoutTarget}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-dark-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-dark-primary transition-all duration-300"
                    style={{ width: `${workoutPct}%` }}
                  />
                </div>
              </div>

              <div className="bg-dark-surface-container-high rounded-lg p-3 flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
                    今日飲水
                  </span>
                  <span className="font-mono text-xs text-dark-primary tabular-nums">
                    {waterIntakeMl.toLocaleString()} ml
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-dark-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-300"
                    style={{ width: `${waterPct}%` }}
                  />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* 4 Training Focus Quick Access */}
      <section className="flex flex-col gap-2.5" aria-label="推薦訓練方向">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-base font-bold text-dark-on-surface">
            依目標挑選今日運動
          </h2>
          <button
            type="button"
            onClick={() => navigate('workouts', { workoutFilter: 'all' })}
            className="font-label text-xs font-semibold text-dark-primary hover:underline min-h-[40px] px-1"
          >
            全部項目
          </button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
          {focusItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.category}
                type="button"
                onClick={() => navigate('workouts', { workoutFilter: item.category })}
                className="text-left bg-dark-surface-container-low rounded-xl p-3.5 shadow-sm flex items-center gap-3 hover:bg-dark-surface-container-high transition-colors duration-150 min-h-[68px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <span
                  className={`w-10 h-10 rounded-lg bg-dark-surface-variant ${item.iconColor} flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-sm font-semibold text-dark-on-surface truncate">
                    {item.title}
                  </span>
                  <span className="font-body text-xs text-dark-on-surface-variant truncate">
                    {item.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </AppLayout>
  );
};

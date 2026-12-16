import React from 'react';
import {
  Dumbbell,
  Flame,
  Flower2,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { SafeImage } from '../components/SafeImage';
import { useFitness } from '../context/FitnessContext';
import { WORKOUT_PROGRAMS } from '../data/workoutsData';
import { WorkoutCategory, WorkoutProgram } from '../types';

const FILTER_OPTIONS: Array<{ id: WorkoutCategory; label: string }> = [
  { id: 'all', label: '全部' },
  { id: 'sculpt', label: '曲線雕塑' },
  { id: 'strength', label: '重訓肌力' },
  { id: 'cardio', label: '有氧燃脂' },
  { id: 'balanced', label: '均衡健康' },
];

function getCategoryIcon(category: WorkoutProgram['category']) {
  switch (category) {
    case 'sculpt':
      return { Icon: Sparkles, color: 'text-dark-primary' };
    case 'cardio':
      return { Icon: Flame, color: 'text-accent' };
    case 'strength':
      return { Icon: Dumbbell, color: 'text-dark-primary' };
    case 'balanced':
      return { Icon: Flower2, color: 'text-dark-tertiary' };
  }
}

export const WorkoutsScreen: React.FC = () => {
  const { workoutFilter, setWorkoutFilter, navigate } = useFitness();

  const featuredWorkout =
    WORKOUT_PROGRAMS.find((w) => w.id === 'glute-strength') ?? WORKOUT_PROGRAMS[1];

  const curatedList = WORKOUT_PROGRAMS.filter((w) => w.id !== featuredWorkout.id);
  const filteredItems =
    workoutFilter === 'all'
      ? curatedList
      : curatedList.filter((w) => w.category === workoutFilter);

  return (
    <AppLayout pageTitle="運動項目與訓練">
      {/* Category Filter Chips */}
      <section className="flex flex-wrap items-center gap-2" aria-label="訓練分類篩選">
        {FILTER_OPTIONS.map((opt) => {
          const active = workoutFilter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => setWorkoutFilter(opt.id)}
              className={`inline-flex items-center px-3.5 py-2 min-h-[40px] rounded-full font-label text-xs font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                active
                  ? 'bg-dark-primary text-dark-on-primary'
                  : 'bg-dark-surface-container-low text-dark-on-surface-variant hover:bg-dark-surface-variant hover:text-dark-primary'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
        {/* Featured Recommended Workout Card */}
        <article className="lg:col-span-5 bg-dark-surface-variant rounded-xl overflow-hidden shadow-sm flex flex-col">
          <div className="relative h-36 lg:h-48 w-full overflow-hidden">
            <SafeImage
              src={featuredWorkout.image}
              alt="美式蜜桃臀與下肢肌力訓練"
              fallbackTitle={featuredWorkout.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-dark-primary-container text-dark-on-primary-container">
              <span className="font-label text-xs font-semibold">推薦進行</span>
            </div>
          </div>
          <div className="p-gutter-lg flex flex-col gap-2">
            <h2 className="font-title text-lg font-bold text-dark-on-surface">
              {featuredWorkout.title}
            </h2>
            <p className="font-body text-sm text-dark-on-surface-variant text-pretty">
              {featuredWorkout.description}
            </p>
            <footer className="flex items-center justify-between gap-3 pt-2">
              <span className="font-mono text-xs text-dark-on-surface-variant tabular-nums">
                {featuredWorkout.durationMin} MIN · {featuredWorkout.kcal} KCAL
              </span>
              <button
                type="button"
                onClick={() =>
                  navigate('player', { workoutId: featuredWorkout.id, backRoute: 'workouts' })
                }
                className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-full bg-dark-primary text-dark-on-primary shadow-sm hover:bg-dark-primary-container hover:text-dark-on-primary-container active:scale-95 transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <span className="font-label text-sm font-semibold">開始訓練</span>
              </button>
            </footer>
          </div>
        </article>

        {/* Workout List Cards */}
        <section className="lg:col-span-7 flex flex-col gap-3" aria-label="所有運動項目">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-base font-bold text-dark-on-surface">精選運動項目</h2>
            <span className="font-label text-xs font-semibold text-dark-on-surface-variant tabular-nums">
              共 {filteredItems.length} 項
            </span>
          </div>

          {filteredItems.map((item) => {
            const { Icon, color } = getCategoryIcon(item.category);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  navigate('player', { workoutId: item.id, backRoute: 'workouts' })
                }
                className="w-full text-left bg-dark-surface-container-low rounded-xl p-gutter-md shadow-sm hover:bg-dark-surface-container-high transition-colors duration-150 flex items-center justify-between gap-3 cursor-pointer min-h-[76px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-lg bg-dark-surface-variant flex items-center justify-center ${color} shrink-0`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h3 className="font-title text-base font-bold text-dark-on-surface truncate">
                      {item.shortTitle}
                    </h3>
                    <p className="font-body text-sm text-dark-on-surface-variant tabular-nums truncate">
                      {item.durationMin} 分鐘 · {item.kcal} kcal · {item.categoryLabel}
                    </p>
                  </div>
                </div>
                <PlayCircle className="w-6 h-6 text-dark-primary shrink-0" aria-hidden="true" />
              </button>
            );
          })}
        </section>
      </div>
    </AppLayout>
  );
};

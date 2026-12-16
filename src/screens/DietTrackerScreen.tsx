import React from 'react';
import {
  Coffee,
  Droplets,
  Plus,
  Sun,
  Trash2,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { SafeImage } from '../components/SafeImage';
import { useFitness } from '../context/FitnessContext';
import { MEAL_BOWL_IMAGE } from '../data/workoutsData';
import { MealType } from '../types';

const MEAL_META: Record<
  MealType,
  { label: string; icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  breakfast: { label: '早餐', icon: Sun, color: 'text-dark-primary' },
  lunch: { label: '午餐', icon: UtensilsCrossed, color: 'text-accent' },
  dinner: { label: '晚餐', icon: Utensils, color: 'text-dark-primary' },
  snack: { label: '點心', icon: Coffee, color: 'text-dark-tertiary' },
};

export const DietTrackerScreen: React.FC = () => {
  const {
    profile,
    meals,
    waterIntakeMl,
    totalKcalConsumed,
    remainingKcal,
    macrosTotals,
    addWater,
    removeMeal,
    navigate,
  } = useFitness();

  const proteinPct = Math.min(
    100,
    Math.round((macrosTotals.protein / Math.max(1, profile.proteinTargetG)) * 100)
  );
  const carbsPct = Math.min(
    100,
    Math.round((macrosTotals.carbs / Math.max(1, profile.carbsTargetG)) * 100)
  );
  const fatPct = Math.min(
    100,
    Math.round((macrosTotals.fat / Math.max(1, profile.fatTargetG)) * 100)
  );

  const remainingProtein = Math.max(0, profile.proteinTargetG - macrosTotals.protein);

  return (
    <AppLayout pageTitle="飲食與熱量紀錄">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
        {/* Left column on desktop: Summary + Coach Recommendation + Water */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          {/* Calorie & Macros Summary Card */}
          <article className="bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
                  今日還可攝取
                </span>
                <p
                  className={`font-mono text-[32px] leading-[36px] font-bold tabular-nums ${
                    remainingKcal < 0 ? 'text-dark-error' : 'text-dark-primary'
                  }`}
                >
                  {remainingKcal.toLocaleString()}{' '}
                  <span className="font-body text-base font-normal text-dark-on-surface-variant">
                    kcal
                  </span>
                </p>
              </div>
              <div className="text-right flex flex-col">
                <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
                  已攝取 / 目標
                </span>
                <span className="font-mono text-base font-bold text-dark-on-surface tabular-nums">
                  {totalKcalConsumed.toLocaleString()} / {profile.dailyKcalTarget.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="bg-dark-surface-container-high rounded-lg p-2.5 flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
                  蛋白質
                </span>
                <span className="font-mono text-xs text-dark-on-surface tabular-nums">
                  {macrosTotals.protein} / {profile.proteinTargetG}g
                </span>
                <div className="w-full h-1.5 rounded-full bg-dark-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-dark-primary transition-all duration-300"
                    style={{ width: `${proteinPct}%` }}
                  />
                </div>
              </div>

              <div className="bg-dark-surface-container-high rounded-lg p-2.5 flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
                  碳水
                </span>
                <span className="font-mono text-xs text-dark-on-surface tabular-nums">
                  {macrosTotals.carbs} / {profile.carbsTargetG}g
                </span>
                <div className="w-full h-1.5 rounded-full bg-dark-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-300"
                    style={{ width: `${carbsPct}%` }}
                  />
                </div>
              </div>

              <div className="bg-dark-surface-container-high rounded-lg p-2.5 flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
                  脂肪
                </span>
                <span className="font-mono text-xs text-dark-on-surface tabular-nums">
                  {macrosTotals.fat} / {profile.fatTargetG}g
                </span>
                <div className="w-full h-1.5 rounded-full bg-dark-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-dark-tertiary transition-all duration-300"
                    style={{ width: `${fatPct}%` }}
                  />
                </div>
              </div>
            </div>
          </article>

          {/* Coach Diet Recommendation Card */}
          <button
            type="button"
            onClick={() =>
              navigate('quick-log', {
                quickLogTab: 'diet',
                backRoute: 'diet',
                prefillMeal: {
                  mealType: 'dinner',
                  name: '舒肥雞胸酪梨藜麥碗',
                  kcal: 440,
                  protein: 36,
                  carbs: 38,
                  fat: 14,
                },
              })
            }
            className="text-left bg-dark-surface-variant rounded-xl p-gutter-md flex items-center gap-3.5 hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <SafeImage
              src={MEAL_BOWL_IMAGE}
              alt="美式高蛋白舒肥雞胸酪梨碗"
              fallbackTitle="舒肥雞胸碗"
              className="w-20 h-20 rounded-lg object-cover shrink-0"
            />
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-label text-xs font-semibold text-dark-primary">
                教練晚餐推薦
              </span>
              <h2 className="font-title text-base font-bold text-dark-on-surface truncate">
                舒肥雞胸酪梨藜麥碗
              </h2>
              <p className="font-body text-sm text-dark-on-surface-variant text-pretty">
                {remainingProtein > 0
                  ? `約 440 kcal，再補 ${remainingProtein}g 蛋白質就完美達標！`
                  : '約 440 kcal，高蛋白均衡營養首選！'}
              </p>
            </div>
          </button>

          {/* Quick Water Intake Card */}
          <article className="bg-dark-surface-container-low rounded-xl p-gutter-md shadow-sm flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-lg bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0">
                <Droplets className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-base font-bold text-dark-on-surface">
                  今日飲水進度
                </span>
                <span className="font-mono text-xs text-dark-on-surface-variant tabular-nums">
                  {waterIntakeMl.toLocaleString()} / {profile.dailyWaterTargetMl.toLocaleString()} ml
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => addWater(250)}
              className="inline-flex items-center gap-1 px-4 py-2 min-h-[44px] rounded-full bg-dark-surface-variant text-dark-primary hover:bg-dark-primary hover:text-dark-on-primary active:scale-95 transition-all duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <span className="font-label text-xs font-semibold tabular-nums whitespace-nowrap">
                +250 ml
              </span>
            </button>
          </article>
        </div>

        {/* Right column on desktop: Meal Log Cards */}
        <section className="lg:col-span-7 flex flex-col gap-3" aria-label="今日餐別紀錄">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-base font-bold text-dark-on-surface">今日飲食紀錄</h2>
            <button
              type="button"
              onClick={() =>
                navigate('quick-log', { quickLogTab: 'diet', backRoute: 'diet' })
              }
              className="inline-flex items-center gap-1 px-4 py-1.5 min-h-[40px] rounded-full bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-label text-xs font-semibold">紀錄飲食</span>
            </button>
          </div>

          {meals.length === 0 ? (
            <div className="bg-dark-surface-container-low rounded-xl p-gutter-lg text-center flex flex-col items-center gap-2">
              <p className="font-body text-sm text-dark-on-surface-variant">
                今天尚未記錄餐點，點擊右上角「紀錄飲食」開始追蹤。
              </p>
            </div>
          ) : (
            meals.map((meal) => {
              const meta = MEAL_META[meal.mealType];
              const Icon = meta.icon;
              return (
                <div
                  key={meal.id}
                  className="bg-dark-surface-container-low rounded-xl p-gutter-md shadow-sm flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-lg bg-dark-surface-variant ${meta.color} flex items-center justify-center shrink-0`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <h3 className="font-title text-base font-bold text-dark-on-surface truncate">
                        {meta.label} · {meal.name}
                      </h3>
                      <span className="font-body text-sm text-dark-on-surface-variant tabular-nums truncate">
                        蛋白質 {meal.protein}g · 碳水 {meal.carbs}g
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-base font-bold text-dark-on-surface tabular-nums">
                      {meal.kcal}
                    </span>
                    <button
                      type="button"
                      aria-label={`刪除 ${meal.name}`}
                      onClick={() => removeMeal(meal.id)}
                      className="w-9 h-9 rounded-full flex items-center justify-center text-dark-outline hover:text-dark-error hover:bg-dark-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </section>
      </div>
    </AppLayout>
  );
};

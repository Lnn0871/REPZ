import React, { useState } from 'react';
import { Pencil } from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { useFitness } from '../context/FitnessContext';
import { BodyPeriod } from '../types';

const PERIODS: Array<{ id: BodyPeriod; label: string }> = [
  { id: 'week', label: '本週' },
  { id: 'month', label: '本月' },
  { id: 'quarter', label: '三個月' },
];

export const BodyGoalsScreen: React.FC = () => {
  const {
    profile,
    weeklyWorkoutsCompleted,
    bmiValue,
    bmiStatusLabel,
    weightDeltaWeek,
    goalProgressPercent,
    getChartData,
    navigate,
  } = useFitness();

  const [period, setPeriod] = useState<BodyPeriod>('week');
  const chart = getChartData(period);

  // Build SVG path dynamically from chart points
  const weights = chart.points.map((p) => p.weight);
  const minW = Math.min(...weights) - 0.3;
  const maxW = Math.max(...weights) + 0.3;
  const range = Math.max(0.5, maxW - minW);

  const svgPoints = chart.points.map((p, idx) => {
    const x =
      chart.points.length <= 1
        ? 160
        : 16 + (idx / (chart.points.length - 1)) * (304 - 16);
    const normalizedY = (p.weight - minW) / range;
    const y = 84 - normalizedY * 56; // maps into y=[28..84]
    return { x: +x.toFixed(1), y: +y.toFixed(1), label: p.label, weight: p.weight };
  });

  const linePath = svgPoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
    .join(' ');
  const areaPath =
    svgPoints.length > 0
      ? `${linePath} L ${svgPoints[svgPoints.length - 1].x} 95 L ${svgPoints[0].x} 95 Z`
      : '';

  const weeklyWorkoutPct = Math.min(
    100,
    Math.round((weeklyWorkoutsCompleted / Math.max(1, profile.weeklyWorkoutTarget)) * 100)
  );

  const periodDelta =
    chart.points.length >= 2
      ? +(
          chart.points[chart.points.length - 1].weight - chart.points[0].weight
        ).toFixed(1)
      : weightDeltaWeek;

  return (
    <AppLayout pageTitle="身體數據與目標">
      {/* Timeframe Tabs */}
      <div className="w-full max-w-md">
        <div
          role="tablist"
          aria-label="數據週期"
          className="grid grid-cols-3 gap-1 p-1 rounded-full bg-dark-surface-container-low"
        >
          {PERIODS.map((p) => {
            const active = period === p.id;
            return (
              <button
                key={p.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setPeriod(p.id)}
                className={`py-2 px-3 min-h-[40px] rounded-full font-label text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                  active
                    ? 'bg-dark-surface-container-high text-dark-primary shadow-sm'
                    : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body Metrics 2x2 Grid (4 cols on large desktop) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 items-stretch" aria-label="身體數據總覽">
        <article className="bg-dark-surface-container-low rounded-xl p-gutter-md shadow-sm flex flex-col gap-1.5 h-full">
          <div className="flex items-center justify-between">
            <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
              體重
            </span>
            <span className="font-label text-[11px] font-medium text-dark-tertiary tabular-nums">
              {periodDelta > 0 ? `+${periodDelta.toFixed(1)}` : periodDelta.toFixed(1)} kg
            </span>
          </div>
          <p className="font-mono text-2xl font-bold text-dark-on-surface tabular-nums">
            {profile.currentWeight.toFixed(1)}{' '}
            <span className="font-body text-sm font-normal text-dark-on-surface-variant">kg</span>
          </p>
          <span className="font-body text-xs text-dark-on-surface-variant tabular-nums">
            目標 {profile.goalWeight.toFixed(1)} kg
          </span>
        </article>

        <article className="bg-dark-surface-container-low rounded-xl p-gutter-md shadow-sm flex flex-col gap-1.5 h-full">
          <div className="flex items-center justify-between">
            <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
              體脂率
            </span>
            <span className="font-label text-[11px] font-medium text-dark-tertiary tabular-nums">
              -0.6%
            </span>
          </div>
          <p className="font-mono text-2xl font-bold text-dark-on-surface tabular-nums">
            {profile.bodyFat.toFixed(1)}{' '}
            <span className="font-body text-sm font-normal text-dark-on-surface-variant">%</span>
          </p>
          <span className="font-body text-xs text-dark-on-surface-variant tabular-nums">
            目標 {profile.goalBodyFat.toFixed(1)}%
          </span>
        </article>

        <article className="bg-dark-surface-container-low rounded-xl p-gutter-md shadow-sm flex flex-col gap-1.5 h-full">
          <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
            骨骼肌重
          </span>
          <p className="font-mono text-2xl font-bold text-dark-on-surface tabular-nums">
            {profile.skeletalMuscle.toFixed(1)}{' '}
            <span className="font-body text-sm font-normal text-dark-on-surface-variant">kg</span>
          </p>
          <span className="font-body text-xs text-dark-tertiary">標準偏高</span>
        </article>

        <article className="bg-dark-surface-container-low rounded-xl p-gutter-md shadow-sm flex flex-col gap-1.5 h-full">
          <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
            BMI 指數
          </span>
          <p className="font-mono text-2xl font-bold text-dark-on-surface tabular-nums">
            {bmiValue.toFixed(1)}
          </p>
          <span className="font-body text-xs text-dark-tertiary">{bmiStatusLabel}</span>
        </article>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
        {/* Weight Trend Chart Card */}
        <article className="lg:col-span-7 bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
          <header className="flex items-center justify-between">
            <h2 className="font-title text-base font-bold text-dark-on-surface">體重變化趨勢</h2>
            <span className="font-mono text-xs text-dark-primary tabular-nums">
              {chart.startLabel} → {chart.endLabel} kg
            </span>
          </header>
          <div className="w-full">
            <svg
              viewBox="0 0 320 110"
              className="w-full h-32 lg:h-40 overflow-visible"
              role="img"
              aria-label="體重變化趨勢折線圖"
            >
              <defs>
                <linearGradient id="pinkArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFB1C2" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#FFB1C2" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line
                x1="12"
                y1="25"
                x2="308"
                y2="25"
                stroke="#594045"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
              <line
                x1="12"
                y1="60"
                x2="308"
                y2="60"
                stroke="#594045"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
              <line
                x1="12"
                y1="95"
                x2="308"
                y2="95"
                stroke="#594045"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
              {areaPath && <path d={areaPath} fill="url(#pinkArea)" />}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="#FFB1C2"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              {svgPoints.map((pt, idx) => {
                const isFirst = idx === 0;
                const isMid = idx === Math.floor(svgPoints.length / 2);
                const isLast = idx === svgPoints.length - 1;
                if (!isFirst && !isMid && !isLast) return null;
                return (
                  <circle
                    key={`${pt.label}-${idx}`}
                    cx={pt.x}
                    cy={pt.y}
                    r={isLast ? 5 : 4}
                    fill={isLast ? '#FFB1C2' : '#1C1B1C'}
                    stroke={isLast ? '#1C1B1C' : '#FFB1C2'}
                    strokeWidth={isLast ? 2 : 2.5}
                  />
                );
              })}
            </svg>
            <div className="flex justify-between px-1 pt-1 font-label text-xs font-semibold text-dark-on-surface-variant">
              {chart.xAxisLabels.map((lbl) => (
                <span key={lbl}>{lbl}</span>
              ))}
            </div>
          </div>
        </article>

        {/* Goal Milestones Card */}
        <article className="lg:col-span-5 bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3 justify-between">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-title text-base font-bold text-dark-on-surface">我的紀錄目標</h2>
            <button
              type="button"
              onClick={() =>
                navigate('quick-log', { quickLogTab: 'weight', backRoute: 'body' })
              }
              className="inline-flex items-center gap-1.5 px-4 py-1.5 min-h-[40px] rounded-full bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-label text-xs font-semibold">更新數據</span>
            </button>
          </header>

          <div className="flex flex-col gap-4 my-auto">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-body text-sm text-dark-on-surface">
                  減脂目標：{profile.goalWeight.toFixed(1)} kg
                </span>
                <span className="font-mono text-xs text-dark-primary tabular-nums">
                  {goalProgressPercent}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-dark-surface-container-high overflow-hidden">
                <div
                  className="h-full rounded-full bg-dark-primary transition-all duration-300"
                  style={{ width: `${goalProgressPercent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-body text-sm text-dark-on-surface">
                  每週運動 {profile.weeklyWorkoutTarget} 次
                </span>
                <span className="font-mono text-xs text-dark-primary tabular-nums">
                  {weeklyWorkoutsCompleted} / {profile.weeklyWorkoutTarget} 次
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-dark-surface-container-high overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-300"
                  style={{ width: `${weeklyWorkoutPct}%` }}
                />
              </div>
            </div>
          </div>
        </article>
      </div>
    </AppLayout>
  );
};

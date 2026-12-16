import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FastForward,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Video,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { SafeImage } from '../components/SafeImage';
import { useFitness } from '../context/FitnessContext';
import { WORKOUT_PROGRAMS } from '../data/workoutsData';

export const WorkoutPlayerScreen: React.FC = () => {
  const { activeWorkoutId, backRoute, navigate, completeWorkout } = useFitness();

  const workout =
    WORKOUT_PROGRAMS.find((w) => w.id === activeWorkoutId) ?? WORKOUT_PROGRAMS[0];

  // Default to index 1 ("02 / 06 單腿伸展核心控制") when opening Pilates to match Stitch initial state,
  // or index 0 for other programs
  const initialIndex = workout.id === 'pilates-core' && workout.exercises.length > 1 ? 1 : 0;

  const [stepIndex, setStepIndex] = useState(initialIndex);
  const [remaining, setRemaining] = useState(workout.exercises[initialIndex].durationSec);
  const [running, setRunning] = useState(true);
  const [completed, setCompleted] = useState(false);

  const currentExercise = workout.exercises[stepIndex];
  const nextExercise =
    stepIndex < workout.exercises.length - 1 ? workout.exercises[stepIndex + 1] : null;

  useEffect(() => {
    const idx = workout.id === 'pilates-core' && workout.exercises.length > 1 ? 1 : 0;
    setStepIndex(idx);
    setRemaining(workout.exercises[idx].durationSec);
    setRunning(true);
    setCompleted(false);
  }, [workout]);

  useEffect(() => {
    if (!running || completed) return;
    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          if (stepIndex < workout.exercises.length - 1) {
            const nextIdx = stepIndex + 1;
            setStepIndex(nextIdx);
            return workout.exercises[nextIdx].durationSec;
          }
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running, completed, stepIndex, workout.exercises]);

  const goToStep = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(workout.exercises.length - 1, nextIdx));
    setStepIndex(clamped);
    setRemaining(workout.exercises[clamped].durationSec);
    setCompleted(false);
  };

  const handleFinishWorkout = () => {
    completeWorkout(workout.id);
    setCompleted(true);
    setRunning(false);
  };

  const mins = String(Math.floor(remaining / 60)).padStart(2, '0');
  const secs = String(remaining % 60).padStart(2, '0');
  const totalSec = Math.max(1, currentExercise.durationSec);
  const progressPct = Math.min(
    100,
    Math.max(0, Math.round(((totalSec - remaining) / totalSec) * 100))
  );

  const setNumStr = String(stepIndex + 1).padStart(2, '0');
  const totalNumStr = String(workout.exercises.length).padStart(2, '0');

  const contextualHeader = (
    <header className="px-page-margin lg:px-0 pt-6 lg:pt-0 pb-4 lg:pb-6 flex items-center justify-between gap-3">
      <button
        type="button"
        aria-label="返回運動列表"
        onClick={() => navigate(backRoute === 'player' ? 'workouts' : backRoute)}
        className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-dark-surface-container-low text-dark-on-surface hover:bg-dark-surface-variant hover:text-dark-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
      >
        <ArrowLeft className="w-5 h-5" aria-hidden="true" />
      </button>
      <div className="flex flex-col items-center min-w-0">
        <span className="font-headline text-xs font-semibold text-dark-primary tracking-wider uppercase tabular-nums">
          SET {stepIndex + 1} / {workout.exercises.length}
        </span>
        <h1 className="font-title text-base font-bold text-dark-on-surface truncate max-w-[220px] sm:max-w-none">
          {workout.shortTitle}
        </h1>
      </div>
      <span className="font-mono text-xs text-dark-on-surface-variant bg-dark-surface-container-low px-3 py-1.5 rounded-full tabular-nums shrink-0">
        {workout.kcal} kcal
      </span>
    </header>
  );

  return (
    <AppLayout
      pageTitle={workout.shortTitle}
      showBottomNav={false}
      contextualHeader={contextualHeader}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
        {/* Visual Demo + Timer Card */}
        <article className="lg:col-span-6 bg-dark-surface-container-low rounded-xl overflow-hidden shadow-sm flex flex-col">
          <div className="relative h-48 lg:h-60 w-full overflow-hidden">
            <SafeImage
              src={workout.image}
              alt={`${currentExercise.title} 動作示範`}
              fallbackTitle={currentExercise.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-primary-container text-dark-on-primary-container">
              <Video className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-label text-xs font-semibold">動作示範</span>
            </div>
            <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-dark-surface/90 text-dark-on-surface">
              <span className="font-mono text-xs tabular-nums">
                {setNumStr} / {totalNumStr}
              </span>
            </div>
          </div>

          {/* Timer & Controls */}
          <div className="p-gutter-lg flex flex-col items-center gap-4">
            <div className="flex flex-col items-center gap-1">
              <h2 className="font-title text-lg font-bold text-dark-on-surface text-center">
                {currentExercise.title}
              </h2>
              <p className="font-mono text-[32px] leading-[36px] font-bold text-dark-primary tabular-nums">
                {mins}:{secs}
              </p>
            </div>

            <div className="w-full h-2 rounded-full bg-dark-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-dark-primary transition-all duration-300"
                style={{ width: `${Math.max(8, progressPct)}%` }}
              />
            </div>

            <div className="flex items-center justify-center gap-4 pt-1">
              <button
                type="button"
                aria-label="上一個動作"
                disabled={stepIndex === 0}
                onClick={() => goToStep(stepIndex - 1)}
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-dark-surface-container-high text-dark-on-surface hover:bg-dark-surface-variant hover:text-dark-primary disabled:opacity-40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <SkipBack className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-dark-primary text-dark-on-primary shadow-sm hover:bg-dark-primary-container hover:text-dark-on-primary-container active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                {running ? (
                  <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                )}
                <span className="font-label text-sm font-semibold whitespace-nowrap">
                  {running ? '暫停計時' : '繼續計時'}
                </span>
              </button>

              <button
                type="button"
                aria-label="下一個動作"
                disabled={stepIndex === workout.exercises.length - 1}
                onClick={() => goToStep(stepIndex + 1)}
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-dark-surface-container-high text-dark-on-surface hover:bg-dark-surface-variant hover:text-dark-primary disabled:opacity-40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <SkipForward className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        {/* Right Column: Exercise Tutorial + Next Preview + Finish CTA */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          {/* Exercise Tutorial Card */}
          <article className="bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-title text-base font-bold text-dark-on-surface">動作教學要點</h2>
              <span className="font-label text-xs font-semibold text-dark-primary bg-dark-surface-variant px-3 py-1 rounded-full">
                {currentExercise.focusTag}
              </span>
            </header>

            <ol className="flex flex-col gap-2.5">
              {currentExercise.instructions.map((text, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-dark-surface-variant text-dark-primary font-mono text-xs flex items-center justify-center shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                  <p className="font-body text-sm text-dark-on-surface-variant text-pretty">
                    {text}
                  </p>
                </li>
              ))}
            </ol>
          </article>

          {/* Next Exercise Preview Card */}
          {nextExercise ? (
            <button
              type="button"
              onClick={() => goToStep(stepIndex + 1)}
              className="text-left bg-dark-surface-variant rounded-xl p-gutter-md flex items-center justify-between gap-3 hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-lg bg-dark-primary-container text-dark-on-primary-container flex items-center justify-center shrink-0">
                  <FastForward className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-xs font-semibold text-dark-primary">
                    下一個動作
                  </span>
                  <h3 className="font-title text-base font-bold text-dark-on-surface truncate">
                    {nextExercise.title}
                  </h3>
                </div>
              </div>
              <span className="font-mono text-base font-bold text-dark-on-surface tabular-nums shrink-0">
                00:{String(nextExercise.durationSec).padStart(2, '0')}
              </span>
            </button>
          ) : null}

          {/* Complete Workout Check-in Action */}
          {completed ? (
            <div className="bg-dark-surface-variant rounded-xl p-gutter-md flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-dark-tertiary">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-title text-sm font-bold text-dark-on-surface">
                    已完成本次訓練打卡！
                  </span>
                  <span className="font-body text-xs text-dark-on-surface-variant">
                    本週運動次數已更新，繼續保持節奏。
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('today')}
                className="px-4 py-2 min-h-[40px] rounded-full bg-dark-primary text-dark-on-primary font-label text-xs font-semibold whitespace-nowrap"
              >
                返回今日
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleFinishWorkout}
              className="w-full inline-flex items-center justify-center gap-2 py-3 min-h-[44px] rounded-full bg-dark-surface-container-high text-dark-primary hover:bg-dark-primary hover:text-dark-on-primary transition-colors font-label text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>完成訓練並打卡</span>
            </button>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

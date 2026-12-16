import React, { useState } from 'react';
import { AppLayout } from '../components/AppLayout';
import { useFitness } from '../context/FitnessContext';
import { GenderOption, UserProfile } from '../types';

const GENDER_OPTIONS: Array<{ id: GenderOption; label: string }> = [
  { id: 'female', label: '女性' },
  { id: 'male', label: '男性' },
  { id: 'other', label: '不透露' },
];

export const SettingsScreen: React.FC = () => {
  const { profile, updateProfile } = useFitness();
  const [form, setForm] = useState<UserProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      ...form,
      name: form.name.trim() || '會員',
      age: Math.max(12, Math.min(100, Number(form.age) || 26)),
      heightCm: Math.max(100, Math.min(230, Number(form.heightCm) || 164)),
      currentWeight: Math.max(30, Math.min(200, Number(form.currentWeight) || 55.8)),
      goalWeight: Math.max(30, Math.min(200, Number(form.goalWeight) || 53.0)),
      weeklyWorkoutTarget: Math.max(1, Math.min(7, Number(form.weeklyWorkoutTarget) || 4)),
      dailyKcalTarget: Math.max(800, Math.min(5000, Number(form.dailyKcalTarget) || 1600)),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <AppLayout pageTitle="設定與基本資料">
      <form
        onSubmit={handleSave}
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start"
      >
        {/* User Basic Info Form Card */}
        <article className="lg:col-span-7 bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
          <header className="flex items-center justify-between">
            <h2 className="font-title text-base font-bold text-dark-on-surface">個人基本資料</h2>
            <span className="font-label text-xs font-semibold text-dark-primary">會員檔案</span>
          </header>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="user-name"
              className="font-label text-xs font-semibold text-dark-on-surface-variant"
            >
              暱稱
            </label>
            <input
              id="user-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-body text-[15px] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
              生理性別
            </span>
            <div className="grid grid-cols-3 gap-2">
              {GENDER_OPTIONS.map((opt) => {
                const active = form.gender === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setForm({ ...form, gender: opt.id })}
                    className={`py-2 min-h-[40px] rounded-full font-label text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                      active
                        ? 'bg-dark-primary text-dark-on-primary'
                        : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="user-age"
                className="font-label text-xs font-semibold text-dark-on-surface-variant"
              >
                年齡
              </label>
              <input
                id="user-age"
                type="number"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-2.5 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="user-height"
                className="font-label text-xs font-semibold text-dark-on-surface-variant"
              >
                身高 (cm)
              </label>
              <input
                id="user-height"
                type="number"
                value={form.heightCm}
                onChange={(e) => setForm({ ...form, heightCm: Number(e.target.value) })}
                className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-2.5 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="start-weight"
                className="font-label text-xs font-semibold text-dark-on-surface-variant"
              >
                目前體重 (kg)
              </label>
              <input
                id="start-weight"
                type="number"
                step="0.1"
                value={form.currentWeight}
                onChange={(e) => setForm({ ...form, currentWeight: Number(e.target.value) })}
                className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-2.5 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="goal-weight"
                className="font-label text-xs font-semibold text-dark-on-surface-variant"
              >
                目標體重 (kg)
              </label>
              <input
                id="goal-weight"
                type="number"
                step="0.1"
                value={form.goalWeight}
                onChange={(e) => setForm({ ...form, goalWeight: Number(e.target.value) })}
                className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-2.5 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
              />
            </div>
          </div>
        </article>

        {/* Right Column: Targets + Preferences + Submit */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <article className="bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
            <h2 className="font-title text-base font-bold text-dark-on-surface">
              訓練與飲食目標設定
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="weekly-days"
                  className="font-label text-xs font-semibold text-dark-on-surface-variant"
                >
                  每週運動 (天)
                </label>
                <input
                  id="weekly-days"
                  type="number"
                  min={1}
                  max={7}
                  value={form.weeklyWorkoutTarget}
                  onChange={(e) =>
                    setForm({ ...form, weeklyWorkoutTarget: Number(e.target.value) })
                  }
                  className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-2.5 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="daily-kcal"
                  className="font-label text-xs font-semibold text-dark-on-surface-variant"
                >
                  每日熱量 (kcal)
                </label>
                <input
                  id="daily-kcal"
                  type="number"
                  step={50}
                  value={form.dailyKcalTarget}
                  onChange={(e) => setForm({ ...form, dailyKcalTarget: Number(e.target.value) })}
                  className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-2.5 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
                />
              </div>
            </div>
          </article>

          <article className="bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
            <h2 className="font-title text-base font-bold text-dark-on-surface">提醒與偏好</h2>
            <label className="flex items-center justify-between gap-3 cursor-pointer min-h-[40px]">
              <span className="font-body text-sm text-dark-on-surface">
                每日運動打卡提醒 (20:00)
              </span>
              <input
                type="checkbox"
                checked={form.workoutReminder}
                onChange={(e) => setForm({ ...form, workoutReminder: e.target.checked })}
                className="w-5 h-5 rounded accent-[#C2185B] bg-dark-surface-container-high border-dark-outline focus:ring-dark-primary"
              />
            </label>
            <label className="flex items-center justify-between gap-3 cursor-pointer min-h-[40px]">
              <span className="font-body text-sm text-dark-on-surface">定時飲水補水通知</span>
              <input
                type="checkbox"
                checked={form.waterReminder}
                onChange={(e) => setForm({ ...form, waterReminder: e.target.checked })}
                className="w-5 h-5 rounded accent-[#C2185B] bg-dark-surface-container-high border-dark-outline focus:ring-dark-primary"
              />
            </label>
          </article>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center py-3.5 min-h-[48px] rounded-full bg-dark-primary text-dark-on-primary shadow-sm hover:bg-dark-primary-container hover:text-dark-on-primary-container active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <span className="font-label text-sm font-semibold">
              {savedNotice ? '已儲存更新 ✓' : '儲存基本資料'}
            </span>
          </button>
        </div>
      </form>
    </AppLayout>
  );
};

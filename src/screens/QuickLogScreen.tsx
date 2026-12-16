import React, { useEffect, useState } from 'react';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { useFitness } from '../context/FitnessContext';
import { MealType } from '../types';

const MEAL_CHIPS: Array<{ id: MealType; label: string }> = [
  { id: 'breakfast', label: '早餐' },
  { id: 'lunch', label: '午餐' },
  { id: 'dinner', label: '晚餐' },
  { id: 'snack', label: '點心' },
];

const QUICK_FOOD_PRESETS = [
  {
    label: '希臘優格莓果',
    name: '希臘優格莓果燕麥',
    kcal: 380,
    protein: 24,
    carbs: 42,
    fat: 12,
  },
  {
    label: '高蛋白飲',
    name: '無糖豆漿蛋白飲',
    kcal: 180,
    protein: 20,
    carbs: 8,
    fat: 6,
  },
  {
    label: '香煎鮭魚沙拉',
    name: '香煎鮭魚沙拉碗',
    kcal: 520,
    protein: 38,
    carbs: 28,
    fat: 26,
  },
];

export const QuickLogScreen: React.FC = () => {
  const {
    profile,
    quickLogTab,
    setQuickLogTab,
    backRoute,
    prefillMeal,
    clearPrefillMeal,
    addMeal,
    logWeight,
    navigate,
  } = useFitness();

  // Diet state
  const [mealType, setMealType] = useState<MealType>('dinner');
  const [foodName, setFoodName] = useState('舒肥雞胸酪梨藜麥碗');
  const [foodKcal, setFoodKcal] = useState(440);
  const [foodProtein, setFoodProtein] = useState(36);
  const [foodCarbs, setFoodCarbs] = useState(38);
  const [foodFat, setFoodFat] = useState(14);

  // Weight state
  const [weight, setWeight] = useState(+(profile.currentWeight - 0.2).toFixed(1));
  const [bodyFat, setBodyFat] = useState(+(profile.bodyFat - 0.2).toFixed(1));
  const [waistCm, setWaistCm] = useState(profile.waistCm);
  const [bodyNote, setBodyNote] = useState('');

  useEffect(() => {
    if (prefillMeal) {
      if (prefillMeal.mealType) setMealType(prefillMeal.mealType);
      setFoodName(prefillMeal.name);
      setFoodKcal(prefillMeal.kcal);
      setFoodProtein(prefillMeal.protein);
      setFoodCarbs(prefillMeal.carbs);
      setFoodFat(prefillMeal.fat);
      clearPrefillMeal();
    }
  }, [prefillMeal, clearPrefillMeal]);

  const handleSaveDiet = (e: React.FormEvent) => {
    e.preventDefault();
    addMeal({
      mealType,
      name: foodName.trim() || '健康餐點',
      kcal: Math.max(0, Number(foodKcal) || 0),
      protein: Math.max(0, Number(foodProtein) || 0),
      carbs: Math.max(0, Number(foodCarbs) || 0),
      fat: Math.max(0, Number(foodFat) || 0),
    });
    navigate('diet');
  };

  const handleSaveWeight = (e: React.FormEvent) => {
    e.preventDefault();
    logWeight({
      weight,
      bodyFat: Math.max(5, Math.min(60, Number(bodyFat) || profile.bodyFat)),
      waistCm: Math.max(40, Math.min(180, Number(waistCm) || profile.waistCm)),
      note: bodyNote.trim(),
    });
    navigate('body');
  };

  const deltaVsCurrent = +(weight - profile.currentWeight).toFixed(1);
  const remainingToGoal = +(weight - profile.goalWeight).toFixed(1);

  const contextualHeader = (
    <header className="px-page-margin lg:px-0 pt-6 lg:pt-0 pb-4 lg:pb-6 flex items-center justify-between gap-3">
      <button
        type="button"
        aria-label="返回"
        onClick={() => navigate(backRoute === 'quick-log' ? 'diet' : backRoute)}
        className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-dark-surface-container-low text-dark-on-surface hover:bg-dark-surface-variant hover:text-dark-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
      >
        <ArrowLeft className="w-5 h-5" aria-hidden="true" />
      </button>
      <h1 className="font-title text-lg font-bold text-dark-on-surface">快速紀錄</h1>
      <div className="w-11" aria-hidden="true" />
    </header>
  );

  return (
    <AppLayout
      pageTitle="快速紀錄"
      showBottomNav={false}
      contextualHeader={contextualHeader}
    >
      {/* Mode Switch Tabs */}
      <div className="w-full max-w-md">
        <div
          role="tablist"
          aria-label="紀錄類型"
          className="grid grid-cols-2 gap-1 p-1 rounded-full bg-dark-surface-container-low"
        >
          <button
            role="tab"
            type="button"
            aria-selected={quickLogTab === 'diet'}
            onClick={() => setQuickLogTab('diet')}
            className={`py-2.5 px-4 min-h-[44px] rounded-full font-label text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
              quickLogTab === 'diet'
                ? 'bg-dark-surface-container-high text-dark-primary shadow-sm'
                : 'text-dark-on-surface-variant hover:text-dark-on-surface'
            }`}
          >
            新增飲食
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={quickLogTab === 'weight'}
            onClick={() => setQuickLogTab('weight')}
            className={`py-2.5 px-4 min-h-[44px] rounded-full font-label text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
              quickLogTab === 'weight'
                ? 'bg-dark-surface-container-high text-dark-primary shadow-sm'
                : 'text-dark-on-surface-variant hover:text-dark-on-surface'
            }`}
          >
            更新體重
          </button>
        </div>
      </div>

      {/* Panel 1: Add Diet */}
      {quickLogTab === 'diet' ? (
        <form
          onSubmit={handleSaveDiet}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start"
        >
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            {/* Meal Type Chips */}
            <article className="bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
              <span className="font-title text-base font-bold text-dark-on-surface">選擇餐別</span>
              <div className="grid grid-cols-4 gap-2">
                {MEAL_CHIPS.map((chip) => {
                  const active = mealType === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMealType(chip.id)}
                      className={`py-2 min-h-[40px] rounded-full font-label text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                        active
                          ? 'bg-dark-primary text-dark-on-primary'
                          : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-on-surface'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </article>

            {/* Diet Form Card */}
            <article className="bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="food-name"
                  className="font-label text-xs font-semibold text-dark-on-surface-variant"
                >
                  餐點名稱
                </label>
                <input
                  id="food-name"
                  type="text"
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                  className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-body text-[15px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-dark-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="food-kcal"
                    className="font-label text-xs font-semibold text-dark-on-surface-variant"
                  >
                    熱量 (kcal)
                  </label>
                  <input
                    id="food-kcal"
                    type="number"
                    value={foodKcal}
                    onChange={(e) => setFoodKcal(Number(e.target.value))}
                    className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-3 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="food-protein"
                    className="font-label text-xs font-semibold text-dark-on-surface-variant"
                  >
                    蛋白質 (g)
                  </label>
                  <input
                    id="food-protein"
                    type="number"
                    value={foodProtein}
                    onChange={(e) => setFoodProtein(Number(e.target.value))}
                    className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-3 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="food-carbs"
                    className="font-label text-xs font-semibold text-dark-on-surface-variant"
                  >
                    碳水化合物 (g)
                  </label>
                  <input
                    id="food-carbs"
                    type="number"
                    value={foodCarbs}
                    onChange={(e) => setFoodCarbs(Number(e.target.value))}
                    className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-3 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="food-fat"
                    className="font-label text-xs font-semibold text-dark-on-surface-variant"
                  >
                    脂肪 (g)
                  </label>
                  <input
                    id="food-fat"
                    type="number"
                    value={foodFat}
                    onChange={(e) => setFoodFat(Number(e.target.value))}
                    className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-3 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
                  />
                </div>
              </div>
            </article>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            {/* Quick Fill Coach Suggestions */}
            <article className="bg-dark-surface-variant rounded-xl p-gutter-md flex flex-col gap-2.5">
              <span className="font-label text-xs font-semibold text-dark-primary">
                快速帶入美式健身餐點
              </span>
              <div className="flex flex-wrap gap-2">
                {QUICK_FOOD_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setFoodName(preset.name);
                      setFoodKcal(preset.kcal);
                      setFoodProtein(preset.protein);
                      setFoodCarbs(preset.carbs);
                      setFoodFat(preset.fat);
                    }}
                    className="px-3 py-1.5 min-h-[40px] rounded-full bg-dark-surface-container-low text-dark-on-surface font-label text-xs font-semibold hover:bg-dark-primary hover:text-dark-on-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </article>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center py-3.5 min-h-[48px] rounded-full bg-dark-primary text-dark-on-primary shadow-sm hover:bg-dark-primary-container hover:text-dark-on-primary-container active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <span className="font-label text-sm font-semibold">儲存飲食紀錄</span>
            </button>
          </div>
        </form>
      ) : (
        /* Panel 2: Update Weight */
        <form
          onSubmit={handleSaveWeight}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start"
        >
          <article className="lg:col-span-6 bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col items-center gap-4">
            <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
              今日測量體重
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="減少 0.1 公斤"
                onClick={() => setWeight((w) => Math.max(30, +(w - 0.1).toFixed(1)))}
                className="w-11 h-11 rounded-full bg-dark-surface-container-high text-dark-on-surface hover:bg-dark-surface-variant hover:text-dark-primary flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <Minus className="w-5 h-5" aria-hidden="true" />
              </button>
              <p className="font-mono text-[32px] leading-[36px] font-bold text-dark-primary tabular-nums">
                {weight.toFixed(1)}{' '}
                <span className="font-body text-base font-normal text-dark-on-surface-variant">
                  kg
                </span>
              </p>
              <button
                type="button"
                aria-label="增加 0.1 公斤"
                onClick={() => setWeight((w) => Math.min(200, +(w + 0.1).toFixed(1)))}
                className="w-11 h-11 rounded-full bg-dark-surface-container-high text-dark-on-surface hover:bg-dark-surface-variant hover:text-dark-primary flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <Plus className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <span className="font-label text-xs font-semibold text-dark-tertiary tabular-nums">
              較上次 {deltaVsCurrent > 0 ? `+${deltaVsCurrent.toFixed(1)}` : deltaVsCurrent.toFixed(1)} kg · 距離目標還差{' '}
              {remainingToGoal > 0 ? remainingToGoal.toFixed(1) : '0.0'} kg
            </span>
          </article>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <article className="bg-dark-surface-container-low rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="body-fat"
                    className="font-label text-xs font-semibold text-dark-on-surface-variant"
                  >
                    體脂率 (%)
                  </label>
                  <input
                    id="body-fat"
                    type="number"
                    step="0.1"
                    value={bodyFat}
                    onChange={(e) => setBodyFat(Number(e.target.value))}
                    className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-3 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="waist-cm"
                    className="font-label text-xs font-semibold text-dark-on-surface-variant"
                  >
                    腰圍 (cm)
                  </label>
                  <input
                    id="waist-cm"
                    type="number"
                    step="0.5"
                    value={waistCm}
                    onChange={(e) => setWaistCm(Number(e.target.value))}
                    className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-mono text-base font-bold px-4 py-3 tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="body-note"
                  className="font-label text-xs font-semibold text-dark-on-surface-variant"
                >
                  今日狀態備註
                </label>
                <input
                  id="body-note"
                  type="text"
                  value={bodyNote}
                  onChange={(e) => setBodyNote(e.target.value)}
                  placeholder="例如：晨起空腹測量、昨晚睡得不錯"
                  className="w-full rounded-md bg-dark-surface-container-high border-0 text-dark-on-surface font-body text-sm px-4 py-3 placeholder:text-dark-outline focus:outline-none focus:ring-2 focus:ring-dark-primary"
                />
              </div>
            </article>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center py-3.5 min-h-[48px] rounded-full bg-dark-primary text-dark-on-primary shadow-sm hover:bg-dark-primary-container hover:text-dark-on-primary-container active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <span className="font-label text-sm font-semibold">儲存身體數據</span>
            </button>
          </div>
        </form>
      )}
    </AppLayout>
  );
};

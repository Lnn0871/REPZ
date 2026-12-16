import React from 'react';
import {
  Activity,
  Dumbbell,
  Flame,
  Home,
  Plus,
  Settings,
  Utensils,
} from 'lucide-react';
import { useFitness } from '../context/FitnessContext';
import { AppRoute } from '../types';

interface AppLayoutProps {
  pageTitle: string;
  showBottomNav?: boolean;
  contextualHeader?: React.ReactNode;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  id: AppRoute;
  shortLabel: string;
  desktopLabel: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}> = [
  { id: 'today', shortLabel: '今日', desktopLabel: '今日總覽', icon: Home },
  { id: 'workouts', shortLabel: '運動', desktopLabel: '運動訓練', icon: Dumbbell },
  { id: 'body', shortLabel: '身體', desktopLabel: '身體數據', icon: Activity },
  { id: 'diet', shortLabel: '飲食', desktopLabel: '飲食熱量', icon: Utensils },
  { id: 'settings', shortLabel: '設定', desktopLabel: '個人設定', icon: Settings },
];

export const AppLayout: React.FC<AppLayoutProps> = ({
  pageTitle,
  showBottomNav = true,
  contextualHeader,
  children,
}) => {
  const { route, navigate, streakDays, profile } = useFitness();

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface">
      <div className="mx-auto w-full max-w-[430px] lg:max-w-6xl lg:grid lg:grid-cols-[248px_1fr] lg:gap-8 lg:px-8 lg:py-8">
        {/* Desktop Sidebar Navigation Rail */}
        <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)] lg:bg-dark-surface-container-low lg:rounded-xl lg:p-6 lg:shadow-sm">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-headline text-xs font-semibold text-dark-primary tracking-wider uppercase">
                PINK PULSE CLUB
              </span>
              <p className="font-title text-lg font-bold text-dark-on-surface truncate">
                嗨，{profile.name}！
              </p>
              <div className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-dark-surface-variant text-dark-primary">
                <Flame className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span className="font-label text-xs font-semibold tabular-nums">
                  {streakDays} 天連續
                </span>
              </div>
            </div>

            <nav aria-label="桌面主導覽列" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors duration-150 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                      active
                        ? 'bg-dark-surface-variant text-dark-primary font-semibold'
                        : 'text-dark-on-surface-variant hover:bg-dark-surface-container-high hover:text-dark-on-surface'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" strokeWidth={active ? 2.25 : 1.75} />
                    <span className="font-label text-sm whitespace-nowrap">{item.desktopLabel}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <button
            type="button"
            onClick={() =>
              navigate('quick-log', {
                quickLogTab: route === 'body' ? 'weight' : 'diet',
                backRoute: route === 'player' || route === 'quick-log' ? 'today' : route,
              })
            }
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-dark-primary text-dark-on-primary font-label text-sm font-semibold shadow-sm hover:bg-dark-primary-container hover:text-dark-on-primary-container active:scale-95 transition-all min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span className="whitespace-nowrap">快速紀錄</span>
          </button>
        </aside>

        {/* Main Column */}
        <div className={`min-w-0 flex flex-col ${showBottomNav ? 'pb-24 lg:pb-6' : 'pb-10'}`}>
          {contextualHeader ? (
            contextualHeader
          ) : (
            <header className="px-page-margin lg:px-0 pt-6 lg:pt-0 pb-4 lg:pb-6 flex items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-headline text-xs font-semibold text-dark-primary tracking-wider uppercase lg:hidden">
                  PINK PULSE CLUB
                </span>
                <h1 className="font-title text-[22px] lg:text-[28px] leading-[28px] lg:leading-[34px] font-bold text-dark-on-surface truncate">
                  {pageTitle}
                </h1>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-dark-surface-variant text-dark-primary">
                  <Flame className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span className="font-label text-xs font-semibold tabular-nums whitespace-nowrap">
                    {streakDays} 天連續
                  </span>
                </span>
              </div>
            </header>
          )}

          <main className="px-page-margin lg:px-0 flex flex-col gap-gutter-md">{children}</main>
        </div>
      </div>

      {/* Mobile Shared Bottom Navigation */}
      {showBottomNav && (
        <nav
          aria-label="主導覽列"
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 max-w-[430px] mx-auto bg-dark-surface-container-low/95 backdrop-blur-md border-t border-dark-outline-variant/40 px-2 py-1.5"
        >
          <div className="grid grid-cols-5 gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex flex-col items-center justify-center min-h-[44px] py-1 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                    active
                      ? 'text-dark-primary'
                      : 'text-dark-on-surface-variant hover:text-dark-primary'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.75} aria-hidden="true" />
                  <span className="font-label text-xs font-semibold mt-0.5 whitespace-nowrap">
                    {item.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};

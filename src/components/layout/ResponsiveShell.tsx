import React from 'react';
import type { ScreenPhase, ToastMessage, VisualTheme } from '../../types/game.types';
import { THEMES } from '../../constants/themes';
import { ToastBanner } from './ToastBanner';

export interface ResponsiveShellProps {
  theme: VisualTheme;
  onThemeChange: (theme: VisualTheme) => void;
  currentPhase: ScreenPhase;
  onNavigatePhase: (phase: ScreenPhase) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  toast?: ToastMessage | null;
  onDismissToast?: () => void;
  children: React.ReactNode;
}

const PHASE_NAV_ITEMS: Array<{ phase: ScreenPhase; label: string }> = [
  { phase: 'splash', label: '1. البداية' },
  { phase: 'home', label: '2. الرئيسية' },
  { phase: 'play_select', label: '3. اختيار النمط' },
  { phase: 'create', label: '4. إعداد المجلس' },
  { phase: 'lobby', label: '5. صالة الانتظار' },
  { phase: 'match', label: '6. ساحة اللعب' },
];

export const ResponsiveShell: React.FC<ResponsiveShellProps> = ({
  theme,
  onThemeChange,
  currentPhase,
  onNavigatePhase,
  soundEnabled,
  onToggleSound,
  toast,
  onDismissToast,
  children,
}) => {
  return (
    <div
      dir="rtl"
      data-theme={theme}
      className={`harfana-viewport-shell ${currentPhase === 'match' ? 'match-viewport' : ''} theme-${theme} flex flex-col justify-between`}
    >
      {/* Top Studio & Theme Utility Bar */}
      <header
        className="w-full border-b px-3 py-2 sm:px-5 sm:py-2.5 sticky top-0 z-40 backdrop-blur-md"
        style={{
          background: 'var(--h-bg-elevated)',
          borderColor: 'var(--h-border)',
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-col gap-2">
          {/* Row 1: Brand Title + Theme Switcher + Sound Toggle */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-base text-white shadow-sm shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #5B2EFF, #2D9CFF)',
                }}
              >
                ح
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-sm sm:text-base tracking-tight">حَرْفَنَة</span>
                  <span
                    className="text-[11px] font-extrabold px-2 py-0.5 rounded-full border"
                    style={{
                      background: 'var(--h-bg-surface)',
                      borderColor: 'var(--h-border)',
                      color: 'var(--h-accent-primary)',
                    }}
                  >
                    حرف واحد يقلب اللعبة
                  </span>
                </div>
              </div>
            </div>

            {/* Live Theme Switcher + Sound Toggle */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <div
                className="flex items-center gap-1 p-1 rounded-xl border"
                style={{
                  background: 'var(--h-bg-primary)',
                  borderColor: 'var(--h-border)',
                }}
              >
                {THEMES.map((t) => {
                  const isActive = theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onThemeChange(t.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition-all ${
                        isActive ? 'h-btn-primary' : 'hover:opacity-85'
                      }`}
                      style={
                        isActive
                          ? undefined
                          : {
                              color: 'var(--h-text-muted)',
                            }
                      }
                    >
                      {t.nameAr}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onToggleSound}
                aria-label={soundEnabled ? 'كتم الصوت' : 'تفعيل الصوت'}
                className="px-2.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all hover:opacity-90"
                style={{
                  background: 'var(--h-bg-surface)',
                  borderColor: 'var(--h-border)',
                  color: soundEnabled ? 'var(--h-accent-primary)' : 'var(--h-text-muted)',
                }}
              >
                {soundEnabled ? '🔊 الصوت' : '🔇 صامت'}
              </button>
            </div>
          </div>

          {/* Row 2: Screen Navigation Pills */}
          <nav
            aria-label="التنقل بين شاشات حرفنة"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar"
          >
            {PHASE_NAV_ITEMS.map((item) => {
              const isCurrent = currentPhase === item.phase;
              return (
                <button
                  key={item.phase}
                  type="button"
                  onClick={() => onNavigatePhase(item.phase)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-extrabold whitespace-nowrap border transition-all ${
                    isCurrent ? 'h-btn-primary' : 'h-card-elevated hover:opacity-90'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="relative flex-1 w-full max-w-6xl mx-auto px-3 py-3 sm:px-5 sm:py-4 flex flex-col gap-3">
        {toast && <ToastBanner toast={toast} onDismiss={onDismissToast} />}
        <div className="flex-1 flex flex-col">{children}</div>
      </main>
    </div>
  );
};

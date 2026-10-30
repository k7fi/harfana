import React from 'react';
import { useGameStore } from '../../store/useGameStore';

export const SplashScreen: React.FC = () => {
  const setPhase = useGameStore((s) => s.setPhase);
  const startQuickPlay = useGameStore((s) => s.startQuickPlay);

  return (
    <section
      dir="rtl"
      aria-label="شاشة البداية والترحيب"
      className="flex-1 flex flex-col items-center justify-center py-4 sm:py-8"
    >
      <div
        className="h-surface-card w-full max-w-2xl p-5 sm:p-8 text-center space-y-6 relative overflow-hidden"
        style={{
          background:
            'linear-gradient(145deg, rgba(91, 46, 255, 0.20), rgba(45, 156, 255, 0.12), var(--h-bg-glass))',
        }}
      >
        {/* Top Tagline Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border h-card-elevated">
          <span style={{ color: 'var(--h-accent-gold)' }}>✨</span>
          <span>لعبة الكلمات الجماعية بدون قاموس آلي • الحكم لأهل المجلس</span>
        </div>

        {/* Hero Animated Arabic Tile Showcase */}
        <div className="space-y-3 py-1">
          <div className="flex items-center justify-center gap-2.5 sm:gap-3.5" dir="rtl">
            <div className="h-tile selected preview-bounce w-16 h-20 sm:w-20 sm:h-24 flex flex-col items-center justify-between py-2 px-1.5 relative">
              <span className="text-[10px] font-black px-1.5 py-0.5 rounded-full bg-black/25">
                1
              </span>
              <span className="text-3xl sm:text-4xl font-black leading-none">ز</span>
              <span className="text-[11px] font-extrabold opacity-95">ب ⬅️ ز (+10)</span>
            </div>

            <div className="h-tile w-16 h-20 sm:w-20 sm:h-24 flex flex-col items-center justify-between py-2 px-1.5">
              <span
                className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full"
                style={{ background: 'var(--h-bg-surface)', color: 'var(--h-text-muted)' }}
              >
                2
              </span>
              <span className="text-3xl sm:text-4xl font-black leading-none">ي</span>
              <span className="text-[10px] font-bold opacity-80">حرف 2</span>
            </div>

            <div className="h-tile w-16 h-20 sm:w-20 sm:h-24 flex flex-col items-center justify-between py-2 px-1.5">
              <span
                className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full"
                style={{ background: 'var(--h-bg-surface)', color: 'var(--h-text-muted)' }}
              >
                3
              </span>
              <span className="text-3xl sm:text-4xl font-black leading-none">ت</span>
              <span className="text-[10px] font-bold opacity-80">حرف 3</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl text-xs font-extrabold border h-card-elevated">
            <span style={{ color: 'var(--h-text-muted)' }}>بيت</span>
            <span>⬅️</span>
            <span style={{ color: 'var(--h-accent-gold)' }}>زيت</span>
            <span>⬅️</span>
            <span style={{ color: 'var(--h-accent-primary)' }}>حيت</span>
          </div>
        </div>

        {/* Brand Title & Slogan */}
        <div className="space-y-2">
          <h1
            className="text-4xl sm:text-5xl font-black tracking-tight"
            style={{ fontFamily: "'Alexandria', 'Cairo', sans-serif" }}
          >
            حَرْفَنَة
          </h1>
          <p
            className="text-base sm:text-lg font-extrabold"
            style={{ color: 'var(--h-accent-primary)' }}
          >
            حرف واحد يقلب اللعبة
          </p>
          <p className="text-xs sm:text-sm max-w-lg mx-auto" style={{ color: 'var(--h-text-muted)' }}>
            استبدل حرفاً واحداً في كل دور لتكوين كلمة عربية جديدة، واجمع نقاط الندرة قبل أن يعترض
            أصدقاؤك في المجلس!
          </p>
        </div>

        {/* Approved Milestone 1 Feature Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <span className="px-3 py-1.5 rounded-xl text-xs font-extrabold border h-card-elevated">
            🔤 30 حرفاً عربياً شاملة ة و ى
          </span>
          <span className="px-3 py-1.5 rounded-xl text-xs font-extrabold border h-card-elevated">
            ⚖️ إملاء عربي هجين ذكي
          </span>
          <span className="px-3 py-1.5 rounded-xl text-xs font-extrabold border h-card-elevated">
            ⏳ مكافآت معلقة حتى إغلاق الاعتراض
          </span>
        </div>

        {/* Primary & Quick Action CTAs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={() => setPhase('home')}
            className="h-btn-primary py-3.5 px-5 rounded-2xl text-sm sm:text-base font-black flex items-center justify-center gap-2"
          >
            <span>🚀 ادخل المجلس الآن</span>
          </button>

          <button
            type="button"
            onClick={() => startQuickPlay()}
            className="h-btn-gold py-3.5 px-5 rounded-2xl text-sm sm:text-base font-black flex items-center justify-center gap-2"
          >
            <span>⚡ لعب سريع مباشر</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default SplashScreen;

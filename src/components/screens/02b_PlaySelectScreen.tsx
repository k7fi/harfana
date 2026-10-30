import React, { useState } from 'react';
import { SEED_WORDS_BY_LENGTH } from '../../constants/seedWords';
import { useGameStore } from '../../store/useGameStore';
import type { GameMode } from '../../types/game.types';

export const PlaySelectScreen: React.FC = () => {
  const settings = useGameStore((s) => s.settings);
  const setPhase = useGameStore((s) => s.setPhase);
  const startQuickPlay = useGameStore((s) => s.startQuickPlay);
  const openCustomPlay = useGameStore((s) => s.openCustomPlay);
  const updateSettings = useGameStore((s) => s.updateSettings);

  const [selectedMode, setSelectedMode] = useState<GameMode>(settings.gameMode);
  const [selectedLength, setSelectedLength] = useState<3 | 4 | 5 | 6>(settings.wordLength);

  const handleModePick = (mode: GameMode) => {
    setSelectedMode(mode);
    updateSettings({ gameMode: mode });
  };

  const handleLengthPick = (len: 3 | 4 | 5 | 6) => {
    setSelectedLength(len);
    updateSettings({ wordLength: len });
  };

  const handleEnterLobbyFirst = () => {
    updateSettings({ gameMode: selectedMode, wordLength: selectedLength });
    setPhase('lobby');
  };

  const sampleSeed = SEED_WORDS_BY_LENGTH[selectedLength]?.[0] ?? 'بيت';

  return (
    <section dir="rtl" aria-label="اختيار اللعب السريع أو المخصص" className="space-y-4">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h2 className="text-lg sm:text-xl font-black">
            🎯 اختيار نمط اللعب: اللعب السريع أم إعدادات المجلس المخصصة؟
          </h2>
          <p className="text-xs font-bold" style={{ color: 'var(--h-text-muted)' }}>
            اختر الانطلاق المباشر بأقل خطوات، أو افتح شاشة التخصيص التدريجية للمضيف
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPhase('home')}
          className="px-3 py-1.5 rounded-xl text-xs font-extrabold h-card-elevated hover:opacity-90"
        >
          → العودة للرئيسية
        </button>
      </div>

      {/* Two Comparison Cards: Quick Play vs Custom Play */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Card A: Quick Play */}
        <div className="h-surface-card p-4 sm:p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-black">⚡ اللعب السريع — بضغطة زر</h3>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-black border"
                style={{
                  background: 'rgba(29, 211, 176, 0.16)',
                  borderColor: 'var(--h-accent-mint)',
                  color: 'var(--h-accent-mint)',
                }}
              >
                انطلاق خلال 3 ثوانٍ
              </span>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: 'var(--h-text-muted)' }}>
              مخصص للجلسات السريعة: اختر طور اللعب وطول الكلمة فقط، وسيتم تطبيق إعدادات السهرة
              القياسية تلقائياً (15 ثانية للدور • 150 نقطة للفوز • 3 اعتراضات).
            </p>

            {/* Quick Mode Picker */}
            <div className="space-y-1.5">
              <div className="text-xs font-extrabold">1. اختر طور الحروف:</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleModePick('inventory')}
                  className={`p-3 rounded-xl text-xs text-right border-2 transition-all ${
                    selectedMode === 'inventory' ? 'h-btn-primary' : 'h-card-elevated'
                  }`}
                >
                  <div className="font-black">🃏 طور أوراق الحروف (7)</div>
                  <div className="text-[11px] opacity-85 mt-0.5">
                    نقاط ندرة (+10 إلى +35) وتكتيك
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleModePick('open')}
                  className={`p-3 rounded-xl text-xs text-right border-2 transition-all ${
                    selectedMode === 'open' ? 'h-btn-primary' : 'h-card-elevated'
                  }`}
                >
                  <div className="font-black">⌨️ الوضع الحر (30 حرف)</div>
                  <div className="text-[11px] opacity-85 mt-0.5">
                    كل الحروف متاحة (+10 لكل كلمة)
                  </div>
                </button>
              </div>
            </div>

            {/* Quick Word Length Picker */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-extrabold">2. اختر طول الكلمة:</span>
                <span className="font-bold" style={{ color: 'var(--h-accent-gold)' }}>
                  مثال البذرة: «{sampleSeed}»
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {([3, 4, 5, 6] as const).map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => handleLengthPick(len)}
                    className={`py-2.5 rounded-xl text-xs font-black border transition-all ${
                      selectedLength === len ? 'h-btn-primary' : 'h-card-elevated'
                    }`}
                  >
                    {len} حروف
                  </button>
                ))}
              </div>
            </div>

            {/* Preset Summary Pill Strip */}
            <div
              className="h-card-elevated p-2.5 text-xs flex items-center justify-between flex-wrap gap-2"
              style={{ color: 'var(--h-text-muted)' }}
            >
              <span>⏱️ وقت الدور: 15ث</span>
              <span>🎯 الفوز: 150ن</span>
              <span>🚨 الاعتراضات: 3</span>
              <span>⚖️ إملاء عربي هجين</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
            <button
              type="button"
              onClick={() =>
                startQuickPlay({
                  gameMode: selectedMode,
                  wordLength: selectedLength,
                })
              }
              className="sm:col-span-2 h-btn-primary py-3 px-4 rounded-xl text-xs sm:text-sm font-black"
            >
              🚀 ابدأ المباراة السريعة فوراً
            </button>
            <button
              type="button"
              onClick={handleEnterLobbyFirst}
              className="h-card-elevated py-3 px-3 rounded-xl text-xs font-extrabold hover:opacity-90"
            >
              ادخل الصالة أولاً
            </button>
          </div>
        </div>

        {/* Card B: Custom Play (Progressive Disclosure) */}
        <div className="h-surface-card p-4 sm:p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-black">🛠️ اللعب المخصص — إعدادات المجلس</h3>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-black border"
                style={{
                  background: 'rgba(255, 200, 61, 0.2)',
                  borderColor: 'var(--h-accent-gold)',
                  color: 'var(--h-accent-gold)',
                }}
              >
                Progressive Disclosure
              </span>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: 'var(--h-text-muted)' }}>
              يعتمد مبدأ <strong>الإفصاح التدريجي</strong>: يعرض الإعدادات الأساسية بوضوح في الواجهة
              الأولى، ويطوي قواعد الإملاء العربي والسياسات المؤقتة (PROVISIONAL) داخل قسم متقدم
              اختياري لمنع إرباك المضيف.
            </p>

            <div className="space-y-2 text-xs">
              <div className="h-card-elevated p-3 space-y-1">
                <div className="font-black" style={{ color: 'var(--h-accent-primary)' }}>
                  ✓ القسم الأساسي (مرئي دائماً):
                </div>
                <div style={{ color: 'var(--h-text-muted)' }}>
                  طور اللعب • طول الكلمة (3-6) • وقت الدور • نقاط الفوز • مدة المباراة (شاملة{' '}
                  <strong>♾️ وقت مفتوح</strong>).
                </div>
              </div>

              <div className="h-card-elevated p-3 space-y-1">
                <div className="font-black" style={{ color: 'var(--h-accent-gold)' }}>
                  ⚙️ القسم المتقدم المطوي (Accordion):
                </div>
                <div style={{ color: 'var(--h-text-muted)' }}>
                  دمج الهمزات ومرونة التاء المربوطة (APPROVED) + سياسات القسم 13 المؤقتة الموسومة
                  بوضوح بـ <strong>PROVISIONAL — قيد اعتماد المنتج</strong>.
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={openCustomPlay}
            className="w-full h-btn-gold py-3 px-4 rounded-xl text-xs sm:text-sm font-black"
          >
            🛠️ افتح شاشة تخصيص إعدادات المجلس ⬅️
          </button>
        </div>
      </div>
    </section>
  );
};

export default PlaySelectScreen;

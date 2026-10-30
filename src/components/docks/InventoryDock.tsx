import React from 'react';
import type { ProvisionalRulePolicies } from '../../types/game.types';

export interface InventoryDockProps {
  inventory: string[];
  selectedLetter: string | null;
  onSelectLetter: (letter: string) => void;
  onDrawLetter: () => void;
  canDrawLetter: boolean;
  drawCostPolicy: ProvisionalRulePolicies['drawLetterCostPolicy'];
  getRarityPoints: (letter: string) => { points: number; isProvisional: boolean };
}

export const InventoryDock: React.FC<InventoryDockProps> = ({
  inventory,
  selectedLetter,
  onSelectLetter,
  onDrawLetter,
  canDrawLetter,
  drawCostPolicy,
  getRarityPoints,
}) => {
  return (
    <section dir="rtl" className="inventory-dock h-surface-card p-3 space-y-2.5">
      {/* Header Row: Title + Draw Letter Button with PROVISIONAL Policy Tag */}
      <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-extrabold">🃏 حروفك الـ 7 الخاصة (طور الأوراق):</span>
          <span
            className="text-[11px] font-bold px-2 py-0.5 rounded-full"
            style={{
              background: 'var(--h-bg-surface)',
              color: 'var(--h-text-muted)',
            }}
          >
            نقاط حسب ندرة الحرف
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={onDrawLetter}
            disabled={!canDrawLetter}
            className="px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 transition-all flex items-center gap-1.5 disabled:opacity-45 disabled:cursor-not-allowed hover:opacity-95"
            style={{
              background: 'var(--h-bg-surface)',
              borderColor: 'var(--h-accent-gold)',
              color: 'var(--h-text-primary)',
            }}
          >
            <span>🎲 اسحب حرف (-2ن)</span>
            <span
              className="text-[9px] font-black px-1.5 py-0.2 rounded border"
              style={{
                background: 'rgba(255, 200, 61, 0.2)',
                borderColor: 'var(--h-accent-gold)',
                color: 'var(--h-accent-gold)',
              }}
              title={
                drawCostPolicy === 'require_min_2_points'
                  ? 'سياسة مؤقتة (PROVISIONAL): يتطلب رصيد 2 نقطة على الأقل'
                  : 'سياسة مؤقتة (PROVISIONAL): مسموح حتى عند رصيد 0'
              }
            >
              PROVISIONAL
            </span>
          </button>
        </div>
      </div>

      {/* 7-Card Hand Grid */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2" dir="rtl">
        {inventory.map((letter, idx) => {
          const { points, isProvisional } = getRarityPoints(letter);
          const isSelected = selectedLetter === letter;
          const isRare = points >= 20;

          return (
            <button
              key={`inv-card-${idx}-${letter}`}
              type="button"
              onClick={() => onSelectLetter(letter)}
              aria-pressed={isSelected}
              className={`p-2 sm:p-2.5 rounded-2xl border-2 flex flex-col items-center justify-between transition-all relative ${
                isSelected
                  ? 'h-btn-primary -translate-y-1.5 ring-2 ring-amber-300'
                  : 'h-card-elevated hover:-translate-y-0.5'
              }`}
              style={
                !isSelected && isRare
                  ? { borderColor: 'var(--h-accent-gold)' }
                  : undefined
              }
            >
              {isProvisional && (
                <span
                  className="text-[8px] font-black px-1 rounded border mb-0.5 leading-tight"
                  style={{
                    background: 'rgba(255, 200, 61, 0.22)',
                    borderColor: 'var(--h-accent-gold)',
                    color: isSelected ? 'inherit' : 'var(--h-accent-gold)',
                  }}
                  title="نقاط ندرة (ى) قاعدة مؤقتة PROVISIONAL"
                >
                  PROVISIONAL
                </span>
              )}

              <span className="text-lg sm:text-xl font-black leading-none my-0.5">
                {letter}
              </span>

              <span
                className="text-[11px] font-black mt-1 px-1.5 py-0.2 rounded-md"
                style={{
                  background: isSelected
                    ? 'rgba(0, 0, 0, 0.18)'
                    : 'var(--h-bg-primary)',
                  color: isSelected
                    ? 'var(--h-accent-primary-text)'
                    : points === 35
                    ? 'var(--h-accent-gold)'
                    : 'var(--h-accent-primary)',
                }}
              >
                +{points}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

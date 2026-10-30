import React from 'react';

export interface OpenKeyboardDockProps {
  /** Expects all 30 Arabic letters including 'ة' and 'ى' */
  letters: string[];
  selectedLetter: string | null;
  onSelectLetter: (letter: string) => void;
}

export const OpenKeyboardDock: React.FC<OpenKeyboardDockProps> = ({
  letters,
  selectedLetter,
  onSelectLetter,
}) => {
  return (
    <section
      dir="rtl"
      aria-label="لوحة الحروف العربية التفاعلية (30 حرفاً)"
      className="keyboard-dock h-surface-card p-3 space-y-2"
    >
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
        <div className="font-extrabold flex items-center gap-1.5 flex-wrap">
          <span>⌨️ لوحة الـ {letters.length} حرفاً العربية (الوضع الحر):</span>
          <span
            className="px-2 py-0.5 rounded-full text-[11px] font-bold border"
            style={{
              background: 'var(--h-bg-surface)',
              borderColor: 'var(--h-border)',
              color: 'var(--h-accent-gold)',
            }}
          >
            شاملة «ة» و «ى»
          </span>
        </div>

        <span
          className="text-[11px] font-bold"
          style={{ color: 'var(--h-text-muted)' }}
        >
          🔒 بدون كيبورد الهاتف الأصلي (+10 نقاط لكل كلمة)
        </span>
      </div>

      {/* 30-Letter Responsive Tactile Grid: 6 columns on compact mobile, 10 columns on tablet/desktop */}
      <div
        dir="rtl"
        className="grid grid-cols-6 sm:grid-cols-10 gap-1.5"
      >
        {letters.map((letter) => {
          const isSelected = selectedLetter === letter;
          const isExtendedLetter = letter === 'ة' || letter === 'ى';

          return (
            <button
              key={`open-key-${letter}`}
              type="button"
              onClick={() => onSelectLetter(letter)}
              aria-pressed={isSelected}
              className={`py-2 px-1 rounded-xl border-2 text-sm sm:text-base font-black flex flex-col items-center justify-center transition-all select-none ${
                isSelected
                  ? 'h-btn-primary -translate-y-1 ring-2 ring-amber-300'
                  : 'h-card-elevated hover:-translate-y-0.5'
              }`}
              style={
                !isSelected && isExtendedLetter
                  ? {
                      borderColor: 'var(--h-accent-gold)',
                    }
                  : undefined
              }
            >
              <span>{letter}</span>
              {isExtendedLetter && (
                <span
                  className="text-[9px] font-extrabold leading-none mt-0.5"
                  style={{
                    color: isSelected ? 'inherit' : 'var(--h-accent-gold)',
                  }}
                >
                  {letter === 'ة' ? 'تاء مربوطة' : 'ألف مقصورة'}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

import React from 'react';

export interface RtlLetterTilesProps {
  currentWord: string;
  selectedSlotIndex: number | null;
  pendingLetter: string | null;
  onSelectSlot: (index: number) => void;
}

export const RtlLetterTiles: React.FC<RtlLetterTilesProps> = ({
  currentWord,
  selectedSlotIndex,
  pendingLetter,
  onSelectSlot,
}) => {
  const baseLetters = Array.from(currentWord);

  return (
    <div
      dir="rtl"
      role="group"
      aria-label="بلاطات حروف الكلمة من اليمين إلى اليسار"
      className="word-tiles flex items-center justify-center gap-2 sm:gap-3 pt-2 pb-1 flex-wrap"
    >
      {baseLetters.map((baseChar, idx) => {
        const isSelected = selectedSlotIndex === idx;
        const isPreviewOnSlot = Boolean(isSelected && pendingLetter);
        const displayedChar = isPreviewOnSlot && pendingLetter ? pendingLetter : baseChar;

        return (
          <button
            key={`rtl-slot-${idx}`}
            type="button"
            onClick={() => onSelectSlot(idx)}
            aria-pressed={isSelected}
            aria-label={`الحرف رقم ${idx + 1}: ${displayedChar}`}
            className={`h-tile ${isSelected ? 'selected' : ''} ${
              isPreviewOnSlot ? 'preview-bounce' : ''
            } w-14 h-16 sm:w-16 sm:h-[74px] flex flex-col items-center justify-between py-1.5 px-1.5 relative`}
          >
            {/* Top Slot Number Badge (1 on far right in RTL) */}
            <span
              className="text-[10px] font-extrabold px-1.5 py-0.2 rounded-full leading-tight"
              style={{
                background: isSelected ? 'rgba(0, 0, 0, 0.22)' : 'var(--h-bg-surface)',
                color: isSelected ? 'var(--h-tile-selected-text)' : 'var(--h-text-muted)',
              }}
            >
              {idx + 1}
            </span>

            {/* Center Isolated Arabic Letter */}
            <span className="text-2xl sm:text-3xl font-black leading-none my-auto">
              {displayedChar}
            </span>

            {/* Bottom Slot State Label */}
            <span className="text-[10px] font-extrabold opacity-90 leading-tight">
              {isPreviewOnSlot
                ? `${baseChar}⬅️${pendingLetter}`
                : isSelected
                ? 'محدد ▲'
                : `حرف ${idx + 1}`}
            </span>
          </button>
        );
      })}
    </div>
  );
};

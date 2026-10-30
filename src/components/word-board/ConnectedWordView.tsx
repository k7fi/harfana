import React from 'react';

export interface ConnectedWordViewProps {
  currentWord: string;
  selectedSlotIndex: number | null;
  pendingLetter: string | null;
  previewPoints: number;
  isProvisionalRarity?: boolean;
}

export const ConnectedWordView: React.FC<ConnectedWordViewProps> = ({
  currentWord,
  selectedSlotIndex,
  pendingLetter,
  previewPoints,
  isProvisionalRarity = false,
}) => {
  const letters = Array.from(currentWord);
  const hasValidSlot =
    selectedSlotIndex !== null &&
    selectedSlotIndex >= 0 &&
    selectedSlotIndex < letters.length;

  const oldLetter = hasValidSlot ? letters[selectedSlotIndex] : null;
  const isPreviewActive = Boolean(hasValidSlot && pendingLetter);

  const previewLetters = [...letters];
  if (isPreviewActive && selectedSlotIndex !== null && pendingLetter) {
    previewLetters[selectedSlotIndex] = pendingLetter;
  }
  const connectedDisplayWord = previewLetters.join('');

  return (
    <div dir="rtl" className="connected-word text-center space-y-2.5">
      {/* Top Status & Live Preview Pill */}
      <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
        <span className="font-bold" style={{ color: 'var(--h-text-muted)' }}>
          الكلمة العربية المتصلة:
        </span>

        {isPreviewActive ? (
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className="px-2.5 py-0.5 rounded-full font-extrabold border"
              style={{
                background: 'rgba(255, 200, 61, 0.18)',
                color: 'var(--h-accent-gold)',
                borderColor: 'var(--h-accent-gold)',
              }}
            >
              ✨ معاينة حيّة (+{previewPoints} نقطة معلقة)
            </span>

            {isProvisionalRarity && (
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-black border"
                style={{
                  background: 'rgba(91, 46, 255, 0.25)',
                  borderColor: 'var(--h-accent-gold)',
                  color: 'var(--h-accent-gold)',
                }}
                title="نقاط ندرة حرف (ى) قاعدة مؤقتة PROVISIONAL بانتظار اعتماد مالك المنتج"
              >
                PROVISIONAL
              </span>
            )}
          </div>
        ) : (
          <span className="text-xs font-semibold" style={{ color: 'var(--h-text-muted)' }}>
            {hasValidSlot
              ? `اختر حرفاً بديلاً للموضع ${(selectedSlotIndex ?? 0) + 1}`
              : 'انقر على أحد حروف الكلمة بالأسفل لتحديده'}
          </span>
        )}
      </div>

      {/* Main Connected Word Display Banner */}
      <div
        className="py-3 px-6 rounded-2xl inline-flex flex-col items-center justify-center min-w-[200px] sm:min-w-[240px] border-2 transition-all"
        style={{
          background: 'var(--h-bg-surface)',
          borderColor: isPreviewActive ? 'var(--h-accent-gold)' : 'var(--h-border)',
          boxShadow: isPreviewActive ? '0 0 24px rgba(255, 200, 61, 0.22)' : undefined,
        }}
      >
        <div
          className="text-3xl sm:text-4xl font-black tracking-wide leading-tight font-display"
          style={{
            fontFamily: "'Alexandria', 'Cairo', sans-serif",
            color: isPreviewActive ? 'var(--h-accent-gold)' : 'var(--h-text-primary)',
          }}
        >
          {connectedDisplayWord}
        </div>

        <div className="text-xs font-bold mt-1.5" style={{ color: 'var(--h-text-muted)' }}>
          {isPreviewActive && oldLetter && pendingLetter ? (
            <span>
              حرف التبديل: «{oldLetter}» ⬅️ «{pendingLetter}» (الموضع {(selectedSlotIndex ?? 0) + 1})
            </span>
          ) : (
            <span>الكلمة المعتمدة على طاولة المجلس</span>
          )}
        </div>
      </div>
    </div>
  );
};

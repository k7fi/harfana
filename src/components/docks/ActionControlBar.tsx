import React from 'react';

export interface ActionControlBarProps {
  canSubmit: boolean;
  challengesLeft: number;
  hasPendingWordToChallenge: boolean;
  onSubmitWord: () => void;
  onTriggerChallenge: () => void;
}

export const ActionControlBar: React.FC<ActionControlBarProps> = ({
  canSubmit,
  challengesLeft,
  hasPendingWordToChallenge,
  onSubmitWord,
  onTriggerChallenge,
}) => {
  const canChallenge = challengesLeft > 0;

  return (
    <div dir="rtl" className="grid grid-cols-12 gap-2 sm:gap-3">
      {/* 5 Columns: Crimson Challenge Button */}
      <button
        type="button"
        onClick={onTriggerChallenge}
        disabled={!canChallenge}
        className={`col-span-5 h-btn-danger py-3 px-2.5 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 ${
          hasPendingWordToChallenge && canChallenge ? 'ring-2 ring-amber-300' : ''
        }`}
        title={
          hasPendingWordToChallenge
            ? 'اعترض على الكلمة المعلقة الحالية (معاينة مرحلة المحكمة PROVISIONAL)'
            : 'معاينة آلية الاعتراض (PROVISIONAL)'
        }
      >
        <span>🚨 اعترض! ({challengesLeft})</span>
      </button>

      {/* 7 Columns: Gold/Primary Submit Word Button */}
      <button
        type="button"
        onClick={onSubmitWord}
        disabled={!canSubmit}
        className={`col-span-7 py-3 px-3 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-all ${
          canSubmit
            ? 'h-btn-gold ring-2 ring-amber-300 animate-pulse'
            : 'h-btn-primary opacity-55'
        }`}
      >
        <span>✅ اعتمد الكلمة</span>
      </button>
    </div>
  );
};

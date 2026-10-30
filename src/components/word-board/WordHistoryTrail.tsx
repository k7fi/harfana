import React from 'react';
import type { PendingWordReward, WordHistoryEntry } from '../../types/game.types';

export interface WordHistoryTrailProps {
  history: WordHistoryEntry[];
  pendingReward: PendingWordReward | null;
}

export const WordHistoryTrail: React.FC<WordHistoryTrailProps> = ({
  history,
  pendingReward,
}) => {
  return (
    <div
      dir="rtl"
      className="word-history-trail h-surface-card px-3 py-2 flex items-center justify-between gap-2 flex-wrap text-xs"
    >
      <div className="flex items-center gap-1.5 flex-wrap overflow-x-auto py-0.5">
        <span className="font-extrabold shrink-0" style={{ color: 'var(--h-text-muted)' }}>
          سلسلة الكلمات:
        </span>

        {history.map((entry, idx) => {
          const isSeed = entry.status === 'seed';
          const isPending = entry.status === 'pending';
          const isRejected = entry.status === 'rejected_provisional';

          return (
            <React.Fragment key={entry.id}>
              <div
                className={`px-2.5 py-1 rounded-xl font-extrabold border inline-flex items-center gap-1.5 transition-all ${
                  isPending ? 'ring-1 ring-amber-400' : ''
                } ${isRejected ? 'line-through opacity-60' : ''}`}
                style={{
                  background: isPending
                    ? 'rgba(255, 200, 61, 0.16)'
                    : 'var(--h-bg-surface)',
                  borderColor: isPending
                    ? 'var(--h-accent-gold)'
                    : isRejected
                    ? 'var(--h-accent-danger)'
                    : 'var(--h-border)',
                }}
              >
                <span className="text-xs sm:text-sm font-black">{entry.word}</span>

                {isSeed && (
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.2 rounded-md"
                    style={{
                      background: 'var(--h-bg-primary)',
                      color: 'var(--h-text-muted)',
                    }}
                  >
                    بذرة
                  </span>
                )}

                {!isSeed && isPending && (
                  <span
                    className="text-[10px] font-black px-1.5 py-0.2 rounded-md"
                    style={{
                      background: 'rgba(255, 200, 61, 0.24)',
                      color: 'var(--h-accent-gold)',
                    }}
                  >
                    ⏳ معلقة (+{entry.points})
                  </span>
                )}

                {!isSeed && entry.status === 'confirmed' && (
                  <span
                    className="text-[10px] font-extrabold px-1.5 py-0.2 rounded-md"
                    style={{
                      background: 'rgba(29, 211, 176, 0.18)',
                      color: 'var(--h-accent-mint)',
                    }}
                  >
                    ✓ +{entry.points}
                  </span>
                )}

                {entry.isProvisionalRarity && (
                  <span
                    className="text-[9px] font-black px-1 rounded border"
                    style={{
                      borderColor: 'var(--h-accent-gold)',
                      color: 'var(--h-accent-gold)',
                    }}
                  >
                    PROVISIONAL
                  </span>
                )}
              </div>

              {idx < history.length - 1 && (
                <span className="opacity-65 select-none" aria-hidden="true">
                  ⬅️
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {pendingReward && (
        <div
          className="px-2.5 py-1 rounded-xl text-[11px] font-extrabold border shrink-0"
          style={{
            background: 'rgba(255, 200, 61, 0.14)',
            borderColor: 'var(--h-accent-gold)',
            color: 'var(--h-accent-gold)',
          }}
        >
          ⏳ بانتظار تثبيت نقاط {pendingReward.playerName} (+{pendingReward.points}ن)
        </div>
      )}
    </div>
  );
};

import React from 'react';
import type { GameMode, PendingWordReward, Player } from '../../types/game.types';

export interface TopHeaderHUDProps {
  players: Player[];
  activePlayerId: string;
  winningScore: number;
  gameMode: GameMode;
  maxMatchDurationMin: 5 | 10 | 15 | null;
  remainingTurnSec: number;
  turnDurationSec: number;
  pendingReward: PendingWordReward | null;
  roomCode?: string;
}

export const TopHeaderHUD: React.FC<TopHeaderHUDProps> = ({
  players,
  activePlayerId,
  winningScore,
  gameMode,
  maxMatchDurationMin,
  remainingTurnSec,
  turnDurationSec,
  pendingReward,
  roomCode,
}) => {
  const safeDuration = Math.max(1, turnDurationSec);
  const progressPct = Math.max(0, Math.min(100, Math.round((remainingTurnSec / safeDuration) * 100)));
  const isLowTime = remainingTurnSec <= 5;
  const activePlayer = players.find((p) => p.id === activePlayerId) ?? players[0];

  return (
    <section dir="rtl" className="match-hud h-surface-card p-3 space-y-2.5">
      {/* Row 1: Match Target, Game Mode Badge, Match Duration Badge */}
      <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            className="px-2.5 py-1 rounded-xl font-black border"
            style={{
              background: 'var(--h-bg-surface)',
              borderColor: 'var(--h-border)',
              color: 'var(--h-accent-gold)',
            }}
          >
            🎯 الهدف: {winningScore}
          </span>

          <span
            className="px-2.5 py-1 rounded-xl font-extrabold border"
            style={{
              background: 'var(--h-bg-surface)',
              borderColor: 'var(--h-border)',
              color: 'var(--h-text-primary)',
            }}
          >
            {gameMode === 'inventory' ? '🃏 طور الأوراق' : '⌨️ الوضع الحر'}
          </span>

          {roomCode && (
            <span
              className="px-2 py-1 rounded-xl font-bold border hidden sm:inline-block"
              style={{
                background: 'var(--h-bg-surface)',
                borderColor: 'var(--h-border)',
                color: 'var(--h-text-muted)',
              }}
            >
              غرفة #{roomCode}
            </span>
          )}
        </div>

        {/* Match Duration Badge (supports null -> وقت مفتوح) */}
        <div
          className="px-2.5 py-1 rounded-xl font-black border flex items-center gap-1"
          style={{
            background: 'var(--h-bg-surface)',
            borderColor: 'var(--h-border)',
            color: maxMatchDurationMin === null ? 'var(--h-accent-mint)' : 'var(--h-accent-gold)',
          }}
        >
          {maxMatchDurationMin === null ? (
            <span>♾️ وقت مفتوح</span>
          ) : (
            <span>⏱️ {maxMatchDurationMin}:00 د</span>
          )}
        </div>
      </div>

      {/* Row 2: 4 Player Scorecards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {players.map((player) => {
          const isTurn = player.id === activePlayerId;
          const hasPendingForPlayer = pendingReward && pendingReward.playerId === player.id;

          return (
            <div
              key={player.id}
              className={`p-2 rounded-xl border transition-all flex flex-col justify-between ${
                isTurn ? 'ring-2 ring-amber-400' : 'opacity-90'
              }`}
              style={{
                background: 'var(--h-bg-surface)',
                borderColor: isTurn ? 'var(--h-accent-gold)' : 'var(--h-border)',
              }}
            >
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1 min-w-0">
                  <span className="text-base leading-none shrink-0">{player.avatar}</span>
                  <span className="text-xs font-extrabold truncate">{player.name}</span>
                </div>
                {isTurn && (
                  <span
                    className="text-xs font-black px-1.5 py-0.5 rounded-md shrink-0"
                    style={{
                      background: 'rgba(255, 200, 61, 0.2)',
                      color: 'var(--h-accent-gold)',
                    }}
                    title="صاحب الدور الحالي"
                  >
                    ★
                  </span>
                )}
              </div>

              <div className="mt-1.5 flex items-center justify-between gap-1 flex-wrap">
                <span
                  className="text-sm font-black"
                  style={{ color: 'var(--h-accent-primary)' }}
                >
                  {player.score} ن
                </span>

                {hasPendingForPlayer ? (
                  <span
                    className="px-1.5 py-0.5 rounded-lg text-[10px] font-black border"
                    style={{
                      background: 'rgba(255, 200, 61, 0.18)',
                      borderColor: 'var(--h-accent-gold)',
                      color: 'var(--h-accent-gold)',
                    }}
                  >
                    ⏳ +{pendingReward.points} معلقة
                  </span>
                ) : (
                  <span
                    className="text-[11px] font-bold"
                    style={{ color: 'var(--h-text-muted)' }}
                  >
                    🚨 {player.challengesLeft}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 3: Turn Timer Countdown & Progress Bar */}
      <div className="space-y-1.5 pt-0.5">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className="font-extrabold"
              style={{ color: 'var(--h-accent-primary)' }}
            >
              🟢 الدور الآن: {activePlayer ? `${activePlayer.avatar} ${activePlayer.name}` : 'اللاعب النشط'}
            </span>
            {pendingReward && (
              <span
                className="px-2 py-0.5 rounded-full text-[11px] font-extrabold border"
                style={{
                  background: 'rgba(255, 200, 61, 0.16)',
                  borderColor: 'var(--h-accent-gold)',
                  color: 'var(--h-accent-gold)',
                }}
              >
                ⏳ «{pendingReward.word}» (+{pendingReward.points} معلقة لانتهاء نافذة الاعتراض)
              </span>
            )}
          </div>

          <span
            className="px-2.5 py-0.5 rounded-lg font-black text-xs border shrink-0"
            style={{
              background: isLowTime ? 'rgba(255, 59, 92, 0.2)' : 'var(--h-bg-surface)',
              borderColor: isLowTime ? 'var(--h-accent-danger)' : 'var(--h-border)',
              color: isLowTime ? 'var(--h-accent-danger)' : 'var(--h-text-primary)',
            }}
          >
            ⏱️ {remainingTurnSec} / {turnDurationSec} ث
          </span>
        </div>

        <div
          className="w-full h-2.5 rounded-full overflow-hidden border"
          style={{
            background: 'var(--h-bg-primary)',
            borderColor: 'var(--h-border)',
          }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progressPct}%`,
              background: isLowTime
                ? 'linear-gradient(90deg, #FF3B5C, #F59E0B)'
                : 'linear-gradient(90deg, #1DD3B0, #2D9CFF, #5B2EFF)',
            }}
          />
        </div>
      </div>
    </section>
  );
};

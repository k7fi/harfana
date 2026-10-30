import React from 'react';
import { useGameStore } from '../../store/useGameStore';

const QUICK_STICKERS = [
  '😂 بدون تأليف!',
  '🔥 جاهزين؟',
  '📚 فصحى بس!',
  '🤫 بلهجتنا مسموح',
];

export const LobbyScreen: React.FC = () => {
  const roomCode = useGameStore((s) => s.roomCode);
  const settings = useGameStore((s) => s.settings);
  const players = useGameStore((s) => s.players);
  const lobbyMessages = useGameStore((s) => s.lobbyMessages);
  const setPhase = useGameStore((s) => s.setPhase);
  const sendLobbyQuickMessage = useGameStore((s) => s.sendLobbyQuickMessage);
  const startMatchFromLobby = useGameStore((s) => s.startMatchFromLobby);
  const showToast = useGameStore((s) => s.showToast);

  const codeDigits = Array.from(roomCode.padEnd(4, '0').slice(0, 4));
  const emptySeatCount = Math.max(0, settings.maxPlayers - players.length);

  return (
    <section dir="rtl" aria-label="صالة انتظار المجلس" className="space-y-4">
      <p className="text-xs font-bold">MOCK: اللاعبون والدردشة والدعوات وQR معاينة محلية؛ الانضمام الحقيقي غير منفذ</p>
      {/* Top Room Header */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">🛋️</span>
          <div>
            <h2 className="text-lg sm:text-xl font-black">مجلس سارة #{roomCode}</h2>
            <p className="text-xs font-bold" style={{ color: 'var(--h-text-muted)' }}>
              بانتظار اكتمال الأصدقاء أو بدء المضيف للمباراة
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPhase('create')}
            className="px-3 py-1.5 rounded-xl text-xs font-extrabold h-card-elevated hover:opacity-90"
          >
            ⚙️ تعديل القوانين
          </button>
          <button
            type="button"
            onClick={() => setPhase('home')}
            className="px-3 py-1.5 rounded-xl text-xs font-extrabold h-card-elevated hover:opacity-90"
          >
            → الرئيسية
          </button>
        </div>
      </div>

      {/* Room Code + SVG QR Preview + Active Settings Summary */}
      <div className="h-surface-card p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* 4-Digit Room Code + QR */}
        <div className="lg:col-span-5 flex items-center justify-between sm:justify-start gap-4">
          {/* Inline SVG QR Code Preview */}
          <div
            className="w-20 h-20 rounded-2xl p-2 flex items-center justify-center border-2 shrink-0"
            style={{
              background: '#FFFFFF',
              borderColor: 'var(--h-accent-gold)',
            }}
            title={`رمز QR للانضمام السريع للغرفة #${roomCode}`}
          >
            <svg
              viewBox="0 0 64 64"
              className="w-full h-full"
              role="img"
              aria-label={`رمز الاستجابة السريعة للغرفة ${roomCode}`}
            >
              <rect width="64" height="64" fill="#FFFFFF" />
              <rect x="4" y="4" width="18" height="18" fill="#181230" />
              <rect x="7" y="7" width="12" height="12" fill="#FFFFFF" />
              <rect x="10" y="10" width="6" height="6" fill="#5B2EFF" />
              <rect x="42" y="4" width="18" height="18" fill="#181230" />
              <rect x="45" y="7" width="12" height="12" fill="#FFFFFF" />
              <rect x="48" y="10" width="6" height="6" fill="#5B2EFF" />
              <rect x="4" y="42" width="18" height="18" fill="#181230" />
              <rect x="7" y="45" width="12" height="12" fill="#FFFFFF" />
              <rect x="10" y="48" width="6" height="6" fill="#5B2EFF" />
              <rect x="26" y="8" width="4" height="4" fill="#181230" />
              <rect x="34" y="12" width="4" height="8" fill="#181230" />
              <rect x="26" y="24" width="12" height="12" fill="#1DD3B0" />
              <rect x="30" y="28" width="4" height="4" fill="#181230" />
              <rect x="8" y="28" width="10" height="4" fill="#181230" />
              <rect x="44" y="28" width="12" height="4" fill="#181230" />
              <rect x="26" y="44" width="6" height="6" fill="#181230" />
              <rect x="36" y="42" width="8" height="4" fill="#181230" />
              <rect x="48" y="46" width="10" height="10" fill="#181230" />
              <rect x="36" y="52" width="8" height="8" fill="#5B2EFF" />
            </svg>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-extrabold" style={{ color: 'var(--h-text-muted)' }}>
              كود الدخول السريع (4 أرقام):
            </div>
            <div className="flex items-center gap-1.5" dir="ltr">
              {codeDigits.map((digit, i) => (
                <span
                  key={`digit-${i}`}
                  className="w-10 h-11 rounded-xl flex items-center justify-center text-lg font-black border-2 h-card-elevated"
                  style={{ borderColor: 'var(--h-accent-gold)', color: 'var(--h-accent-gold)' }}
                >
                  {digit}
                </span>
              ))}
            </div>
            <div className="text-[11px] font-bold" style={{ color: 'var(--h-text-muted)' }}>
              الرمز النصي: <span dir="ltr">{ codeDigits.join(' ') }</span>
            </div>
          </div>
        </div>

        {/* Summary Pills of Active Settings */}
        <div className="lg:col-span-7 space-y-2">
          <div className="text-xs font-extrabold" style={{ color: 'var(--h-text-muted)' }}>
            ملخص قوانين المجلس المعتمدة لهذه الجلسة:
          </div>

          <div className="flex items-center gap-2 flex-wrap text-xs">
            <span className="px-3 py-1.5 rounded-xl font-black h-card-elevated">
              {settings.gameMode === 'inventory'
                ? '🃏 طور أوراق الحروف (7)'
                : '⌨️ الوضع الحر (30 حرفاً)'}
            </span>
            <span className="px-3 py-1.5 rounded-xl font-black h-card-elevated">
              📏 {settings.wordLength} حروف
            </span>
            <span className="px-3 py-1.5 rounded-xl font-black h-card-elevated">
              ⏱️ الدور: {settings.turnDurationSec} ثانية
            </span>
            <span className="px-3 py-1.5 rounded-xl font-black h-card-elevated">
              🎯 الفوز: {settings.winningScore} نقطة
            </span>
            <span
              className="px-3 py-1.5 rounded-xl font-black h-card-elevated"
              style={{
                color:
                  settings.maxMatchDurationMin === null
                    ? 'var(--h-accent-mint)'
                    : 'var(--h-accent-gold)',
              }}
            >
              {settings.maxMatchDurationMin === null
                ? '♾️ وقت مفتوح'
                : `⏳ ${settings.maxMatchDurationMin} دقائق`}
            </span>
            <span className="px-3 py-1.5 rounded-xl font-bold h-card-elevated">
              {settings.unifyHamza ? '✅ دمج الهمزات' : '⬜ همزات منفصلة'}
            </span>
            <span className="px-3 py-1.5 rounded-xl font-bold h-card-elevated">
              {settings.flexibleTaMarbuta ? '✅ مرونة ة/ه' : '⬜ ة/ه منفصلتان'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: 6 Player Seats + Quick Majlis Chat */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* 6 Player Seats (4 connected + 2 invite slots) */}
        <div className="lg:col-span-7 h-surface-card p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-black text-sm">
              👥 مقاعد المجلس ({players.length} / {settings.maxPlayers} لاعبين متصلين)
            </span>
            <span className="font-bold" style={{ color: 'var(--h-accent-mint)' }}>
              الحد الأدنى للبدء: لاعبان
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {players.map((player) => (
              <div
                key={player.id}
                className="h-card-elevated p-3 flex flex-col justify-between gap-2 border-2"
                style={{
                  borderColor: player.isHost ? 'var(--h-accent-gold)' : 'var(--h-border)',
                }}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-2xl">{player.avatar}</span>
                  {player.isHost ? (
                    <span
                      className="text-[10px] font-black px-2 py-0.5 rounded-full"
                      style={{
                        background: 'rgba(255, 200, 61, 0.2)',
                        color: 'var(--h-accent-gold)',
                      }}
                    >
                      👑 المضيف
                    </span>
                  ) : (
                    <span
                      className="text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                      style={{
                        background: player.isReady
                          ? 'rgba(29, 211, 176, 0.18)'
                          : 'rgba(255, 200, 61, 0.15)',
                        color: player.isReady
                          ? 'var(--h-accent-mint)'
                          : 'var(--h-accent-gold)',
                      }}
                    >
                      {player.isReady ? 'جاهز ✓' : 'يتجهز...'}
                    </span>
                  )}
                </div>

                <div>
                  <div className="font-black text-sm">{player.name}</div>
                  <div className="text-[11px]" style={{ color: 'var(--h-text-muted)' }}>
                    {player.title}
                  </div>
                </div>
              </div>
            ))}

            {Array.from({ length: emptySeatCount }).map((_, idx) => (
              <button
                key={`empty-seat-${idx}`}
                type="button"
                onClick={() =>
                  showToast(`[محاكاة MOCK] دعوة المقعد رقم ${players.length + idx + 1}`, 'info')
                }
                className="h-card-elevated p-3 border-2 border-dashed flex flex-col items-center justify-center gap-1.5 text-center opacity-80 hover:opacity-100"
              >
                <span className="text-xl">➕</span>
                <span className="text-xs font-extrabold">مقعد متاح ({players.length + idx + 1})</span>
                <span className="text-[10px]" style={{ color: 'var(--h-text-muted)' }}>
                  انقر لدعوة صديق
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Majlis Chat Stickers + Feed */}
        <div className="lg:col-span-5 h-surface-card p-4 flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-black text-sm">💬 دردشة المجلس السريعة</span>
              <span style={{ color: 'var(--h-text-muted)' }}>ملصقات تفاعلية</span>
            </div>

            {/* Live Chat Feed */}
            <div className="space-y-2 max-h-48 overflow-y-auto pr-0.5">
              {lobbyMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="h-card-elevated p-2.5 text-xs flex items-start justify-between gap-2"
                >
                  <div className="flex items-start gap-2">
                    <span className="text-base leading-none">{msg.avatar}</span>
                    <div>
                      <span className="font-black">{msg.playerName}: </span>
                      <span>{msg.text}</span>
                    </div>
                  </div>
                  <span
                    className="text-[10px] shrink-0"
                    style={{ color: 'var(--h-text-muted)' }}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Sticker Buttons */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold" style={{ color: 'var(--h-text-muted)' }}>
              أرسل تفاعلاً سريعاً لأهل المجلس:
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {QUICK_STICKERS.map((sticker) => (
                <button
                  key={sticker}
                  type="button"
                  onClick={() => sendLobbyQuickMessage(sticker)}
                  className="py-2 px-2.5 rounded-xl text-xs font-extrabold h-card-elevated hover:opacity-90 text-right"
                >
                  {sticker}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Primary CTA */}
      <button
        type="button"
        onClick={() => startMatchFromLobby()}
        className="w-full h-btn-gold py-3.5 px-5 rounded-2xl text-sm sm:text-base font-black flex items-center justify-center gap-2"
      >
        <span>🔥 ابدأ المباراة الآن</span>
      </button>
    </section>
  );
};

export default LobbyScreen;

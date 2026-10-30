import React, { useState } from 'react';
import { ARABIC_30_LETTERS, getLetterRarityMeta } from '../../constants/arabicLetters';
import { ActionControlBar } from '../docks/ActionControlBar';
import { InventoryDock } from '../docks/InventoryDock';
import { OpenKeyboardDock } from '../docks/OpenKeyboardDock';
import { TopHeaderHUD } from '../layout/TopHeaderHUD';
import { ConnectedWordView } from '../word-board/ConnectedWordView';
import { RtlLetterTiles } from '../word-board/RtlLetterTiles';
import { WordHistoryTrail } from '../word-board/WordHistoryTrail';
import { useGameStore } from '../../store/useGameStore';

export const ActiveMatchScreen: React.FC = () => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const roomCode = useGameStore((s) => s.roomCode);
  const settings = useGameStore((s) => s.settings);
  const players = useGameStore((s) => s.players);
  const activePlayerId = useGameStore((s) => s.activePlayerId);
  const currentWord = useGameStore((s) => s.currentWord);
  const selectedSlotIndex = useGameStore((s) => s.selectedSlotIndex);
  const pendingLetter = useGameStore((s) => s.pendingLetter);
  const pendingReward = useGameStore((s) => s.pendingReward);
  const wordHistory = useGameStore((s) => s.wordHistory);
  const remainingTurnSec = useGameStore((s) => s.remainingTurnSec);
  const challengePreviewModalOpen = useGameStore((s) => s.challengePreviewModalOpen);

  const selectTileSlot = useGameStore((s) => s.selectTileSlot);
  const pickReplacementLetter = useGameStore((s) => s.pickReplacementLetter);
  const submitModifiedWord = useGameStore((s) => s.submitModifiedWord);
  const commitPendingReward = useGameStore((s) => s.commitPendingReward);
  const drawNewInventoryLetter = useGameStore((s) => s.drawNewInventoryLetter);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const triggerChallenge = useGameStore((s) => s.triggerChallenge);
  const closeChallengePreview = useGameStore((s) => s.closeChallengePreview);
  const simulateProvisionalCourtDecision = useGameStore(
    (s) => s.simulateProvisionalCourtDecision,
  );

  const activePlayer = players.find((p) => p.id === activePlayerId) ?? players[0];
  const policies = settings.provisionalPolicies;

  const previewRarity = pendingLetter
    ? getLetterRarityMeta(pendingLetter, policies)
    : { points: 10 as const, isProvisional: false };

  const previewPoints = settings.gameMode === 'open' ? 10 : previewRarity.points;
  const isProvisionalRarity =
    settings.gameMode === 'inventory' && Boolean(previewRarity.isProvisional);

  const canSubmit = Boolean(selectedSlotIndex !== null && pendingLetter &&
    (settings.gameMode === 'open' || activePlayer?.inventory.includes(pendingLetter)) && !challengePreviewModalOpen);
  const canDrawLetter =
    policies.drawLetterCostPolicy === 'allow_at_zero' ||
    (activePlayer?.score ?? 0) >= 2;

  const sortedLeaderboard = [...players].sort((a, b) => b.score - a.score);
  const challengedWordTarget = pendingReward?.word ?? currentWord;

  return (
    <section
      dir="rtl"
      aria-label="ساحة اللعب النشطة"
      data-details-open={detailsOpen}
      className="match-arena flex flex-col lg:grid lg:grid-cols-12 lg:gap-5 gap-3.5"
    >
      <button type="button" className="match-details-toggle h-card-elevated text-xs font-bold p-2 lg:hidden" aria-expanded={detailsOpen} onClick={() => setDetailsOpen(!detailsOpen)}>
        {detailsOpen ? 'العودة إلى اللعب' : 'تفاصيل المجلس والنقاط المعلقة'}
      </button>
      {/* RIGHT COLUMN (Desktop Col 1-3): Room & Leaderboard + Orthography & Provisional Policy Summary + Pending Reward Confirmation */}
      <aside className="order-2 lg:order-1 lg:col-span-3 space-y-3">
        {/* Pending Reward Confirmation Card */}
        <div
          className="h-surface-card p-3.5 space-y-2.5 border-2"
          style={{
            borderColor: pendingReward ? 'var(--h-accent-gold)' : 'var(--h-border)',
          }}
        >
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-black">⏳ حالة المكافأة المعلقة</span>
            <span
              className="text-[10px] font-black px-2 py-0.5 rounded-full"
              style={{
                background: pendingReward
                  ? 'rgba(255, 200, 61, 0.2)'
                  : 'var(--h-bg-surface)',
                color: pendingReward ? 'var(--h-accent-gold)' : 'var(--h-text-muted)',
              }}
            >
              {pendingReward ? 'نافذة الطعن مفتوحة' : 'لا توجد نقاط معلقة'}
            </span>
          </div>

          {pendingReward ? (
            <div className="space-y-2 text-xs">
              <div className="h-card-elevated p-2.5 space-y-1">
                <div className="font-black text-sm" style={{ color: 'var(--h-accent-gold)' }}>
                  «{pendingReward.word}» (+{pendingReward.points} نقطة معلقة)
                </div>
                <div className="text-[11px]" style={{ color: 'var(--h-text-muted)' }}>
                  اللاعب: {pendingReward.playerName} • التبديل: «{pendingReward.oldLetter}» ⬅️ «
                  {pendingReward.newLetter}»
                </div>
                {pendingReward.usesProvisionalRarity && (
                  <div className="text-[10px] font-black text-amber-300">
                    PROVISIONAL: نقاط ندرة حرف (ى) المؤقتة
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={commitPendingReward}
                className="w-full h-btn-primary py-2 px-3 rounded-xl text-xs font-black"
              >
                ✓ تثبيت النقاط المعلقة (إغلاق نافذة الاعتراض)
              </button>
            </div>
          ) : (
            <p className="text-[11px]" style={{ color: 'var(--h-text-muted)' }}>
              عند طرح كلمة جديدة، تُحتجز نقاطها مؤقتاً حتى انتهاء نافذة الاعتراض أو بدء الدور
              التالي.
            </p>
          )}
        </div>

        {/* Leaderboard Sidebar Card */}
        <div className="h-surface-card p-3.5 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-black">🏆 ترتيب مجلس #{roomCode}</span>
            <span style={{ color: 'var(--h-accent-gold)' }}>الهدف: {settings.winningScore}ن</span>
          </div>

          <div className="space-y-1.5">
            {sortedLeaderboard.map((p, idx) => (
              <div
                key={p.id}
                className="h-card-elevated p-2 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-black w-4 text-center">{idx + 1}.</span>
                  <span>{p.avatar}</span>
                  <span className="font-extrabold">{p.name}</span>
                </div>
                <span className="font-black" style={{ color: 'var(--h-accent-primary)' }}>
                  {p.score} ن
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Active Orthography & Provisional Policy Summary */}
        <div className="h-surface-card p-3.5 space-y-2 text-xs">
          <div className="font-black">⚖️ قواعد الإملاء والسياسات النشطة</div>
          <div className="space-y-1 text-[11px]" style={{ color: 'var(--h-text-muted)' }}>
            <div>
              • دمج الهمزات (APPROVED):{' '}
              <strong style={{ color: 'var(--h-text-primary)' }}>
                {settings.unifyHamza ? 'مفعّل' : 'معطّل'}
              </strong>
            </div>
            <div>
              • مرونة ة/ه (APPROVED):{' '}
              <strong style={{ color: 'var(--h-text-primary)' }}>
                {settings.flexibleTaMarbuta ? 'مفعّل' : 'معطّل'}
              </strong>
            </div>
            <div>
              • ندرة «ى» [PROVISIONAL]:{' '}
              <strong style={{ color: 'var(--h-accent-gold)' }}>
                +{policies.alifMaqsuraRarityPoints}ن
              </strong>
            </div>
            <div>
              • اليد عند الرفض [PROVISIONAL]:{' '}
              <strong style={{ color: 'var(--h-accent-gold)' }}>
                {policies.rejectedWordInventoryPolicy === 'restore_previous_hand'
                  ? 'استرجاع اليد السابقة'
                  : 'بقاء اليد المستهلكة'}
              </strong>
            </div>
          </div>
        </div>
      </aside>

      {/* CENTER COLUMN (Desktop Col 4-9): Main Word Arena */}
      <div className="match-center order-1 lg:order-2 lg:col-span-6 space-y-3">
        <p className="text-[10px] font-bold" style={{color:'var(--h-text-muted)'}}>MOCK: معاينة محلية؛ المؤقت والدور واللاعبون بيانات تجريبية</p>
        {/* 1. Top Header HUD */}
        <TopHeaderHUD
          players={players}
          activePlayerId={activePlayerId}
          winningScore={settings.winningScore}
          gameMode={settings.gameMode}
          maxMatchDurationMin={settings.maxMatchDurationMin}
          remainingTurnSec={remainingTurnSec}
          turnDurationSec={settings.turnDurationSec}
          pendingReward={pendingReward}
          roomCode={roomCode}
        />

        {/* 2. Word History Trail */}
        <WordHistoryTrail history={wordHistory} pendingReward={pendingReward} />

        {/* 3. Main Interactive Word Stage (Connected Arabic Word + RTL Letter Tiles) */}
        <div className="match-word-stage h-surface-card p-3.5 sm:p-4 space-y-3">
          {/* Mode Toggle Pill for Live Testing */}
          <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
            <span className="font-extrabold" style={{ color: 'var(--h-text-muted)' }}>
              انقر على خانة الحرف ثم اختر حرفاً بديلاً:
            </span>

            <div
              className="flex items-center gap-1 p-1 rounded-xl border"
              style={{
                background: 'var(--h-bg-primary)',
                borderColor: 'var(--h-border)',
              }}
            >
              <button
                type="button"
                onClick={() => updateSettings({ gameMode: 'inventory' })}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
                  settings.gameMode === 'inventory' ? 'h-btn-primary' : 'hover:opacity-85'
                }`}
              >
                🃏 طور الأوراق (7)
              </button>
              <button
                type="button"
                onClick={() => updateSettings({ gameMode: 'open' })}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
                  settings.gameMode === 'open' ? 'h-btn-primary' : 'hover:opacity-85'
                }`}
              >
                ⌨️ الوضع الحر (30 حرفاً)
              </button>
            </div>
          </div>

          <ConnectedWordView
            currentWord={currentWord}
            selectedSlotIndex={selectedSlotIndex}
            pendingLetter={pendingLetter}
            previewPoints={previewPoints}
            isProvisionalRarity={isProvisionalRarity}
          />

          <RtlLetterTiles
            currentWord={currentWord}
            selectedSlotIndex={selectedSlotIndex}
            pendingLetter={pendingLetter}
            onSelectSlot={selectTileSlot}
          />
        </div>

        {/* 4. Letter Selection Dock (Inventory 7-Card Hand OR 30-Letter Open Keyboard) */}
        {settings.gameMode === 'inventory' ? (
          <InventoryDock
            inventory={activePlayer?.inventory ?? []}
            selectedLetter={pendingLetter}
            onSelectLetter={pickReplacementLetter}
            onDrawLetter={() => {
              drawNewInventoryLetter();
            }}
            canDrawLetter={canDrawLetter}
            drawCostPolicy={policies.drawLetterCostPolicy}
            getRarityPoints={(letter) => {
              const meta = getLetterRarityMeta(letter, policies);
              return { points: meta.points, isProvisional: meta.isProvisional };
            }}
          />
        ) : (
          <OpenKeyboardDock
            letters={[...ARABIC_30_LETTERS]}
            selectedLetter={pendingLetter}
            onSelectLetter={pickReplacementLetter}
          />
        )}

        {/* 5. Bottom Action Control Bar */}
        <ActionControlBar
          canSubmit={canSubmit}
          challengesLeft={activePlayer?.challengesLeft ?? 0}
          hasPendingWordToChallenge={Boolean(pendingReward)}
          onSubmitWord={() => {
            submitModifiedWord();
          }}
          onTriggerChallenge={triggerChallenge}
        />
      </div>

      {/* LEFT COLUMN (Desktop Col 10-12): Turn Log, Keyboard Shortcuts & Provisional Court Simulation Panel */}
      <aside className="order-3 lg:col-span-3 space-y-3">
        {/* Turn Log */}
        <div className="h-surface-card p-3.5 space-y-2.5 text-xs">
          <div className="font-black">📜 سجل حركات المجلس</div>
          <div className="space-y-1.5 max-h-44 overflow-y-auto">
            {[...wordHistory].reverse().map((entry) => (
              <div
                key={`log-${entry.id}`}
                className="h-card-elevated p-2 flex items-center justify-between gap-2"
              >
                <div>
                  <span className="font-black">{entry.word}</span>
                  <span className="text-[11px] mr-1.5" style={{ color: 'var(--h-text-muted)' }}>
                    ({entry.playerName})
                  </span>
                </div>
                <span className="text-[10px] font-extrabold">
                  {entry.status === 'seed'
                    ? '🌱 بذرة'
                    : entry.status === 'pending'
                    ? `⏳ +${entry.points}`
                    : entry.status === 'rejected_provisional'
                    ? '❌ مرفوضة'
                    : `✓ +${entry.points}`}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Keyboard Shortcuts Guide */}
        <div className="h-surface-card p-3.5 space-y-2 text-xs">
          <div className="font-black">⌨️ اختصارات لوحة المفاتيح</div>
          <div className="space-y-1 text-[11px]" style={{ color: 'var(--h-text-muted)' }}>
            <div>
              • <kbd className="px-1.5 py-0.5 rounded h-card-elevated font-black">1-6</kbd>{' '}
              لتحديد الخانة
            </div>
            <div>
              • <kbd className="px-1.5 py-0.5 rounded h-card-elevated font-black">Enter</kbd>{' '}
              لاعتماد الكلمة
            </div>
            <div>
              • <kbd className="px-1.5 py-0.5 rounded h-card-elevated font-black">Space</kbd>{' '}
              للاعتراض
            </div>
          </div>
        </div>

        {/* Provisional Court Simulation Quick Panel */}
        <div
          className="h-surface-card p-3.5 space-y-2 text-xs border-2"
          style={{ borderColor: 'var(--h-accent-gold)' }}
        >
          <div className="flex items-center justify-between gap-1 flex-wrap">
            <span className="font-black" style={{ color: 'var(--h-accent-gold)' }}>
              ⚖️ محاكاة المحكمة
            </span>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-black border border-amber-400 text-amber-300">
              PROVISIONAL
            </span>
          </div>
          <p className="text-[11px]" style={{ color: 'var(--h-text-muted)' }}>
            شاشات المحكمة والتصويت الكاملة مؤجلة للمرحلة الثانية (Milestone 2). يمكنك فتح نافذة
            المعاينة لاختبار قبول أو رفض الكلمة المعلقة.
          </p>
          <button
            type="button"
            onClick={triggerChallenge}
            className="w-full py-2 px-3 rounded-xl text-xs font-extrabold h-card-elevated hover:opacity-90"
          >
            🔍 فتح معاينة الاعتراض [PROVISIONAL]
          </button>
        </div>
      </aside>

      {/* PROVISIONAL CHALLENGE PREVIEW MODAL (Milestone 1 — Correction 3) */}
      {challengePreviewModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="معاينة الاعتراض المؤقتة للمرحلة الأولى"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
        >
          <div
            dir="rtl"
            className="h-surface-card w-full max-w-lg max-h-[90dvh] overflow-y-auto p-5 space-y-4 border-2"
            style={{ borderColor: 'var(--h-accent-gold)' }}
          >
            {/* Modal Badge & Title */}
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border border-amber-400 bg-amber-500/20 text-amber-300">
                <span>⚠️ PROVISIONAL — معاينة تمهيدية للمرحلة الأولى (Milestone 1)</span>
              </div>
              <h3 className="text-lg font-black">
                🚨 معاينة الاعتراض على الكلمة «{challengedWordTarget}»
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--h-text-muted)' }}>
                شاشات المحكمة الكاملة (المرافعة • التصويت المباشر • حسم التعادل النهائي) مجدولة
                للمرحلة الثانية (Milestone 2) بعد الاعتماد النهائي لسياسات القسم 13 من قِبل مالك
                المنتج.
              </p>
            </div>

            {/* Active Provisional Policies Summary */}
            <div className="h-card-elevated p-3.5 space-y-2 text-xs">
              <div className="font-black" style={{ color: 'var(--h-accent-gold)' }}>
                السياسات المؤقتة النشطة حالياً (PROVISIONAL):
              </div>
              <ul className="space-y-1 text-[11px]" style={{ color: 'var(--h-text-muted)' }}>
                <li>
                  • الكلمة محل المراجعة:{' '}
                  <strong style={{ color: 'var(--h-text-primary)' }}>
                    «{challengedWordTarget}»
                  </strong>
                  {pendingReward
                    ? ` (مكافأة معلقة: +${pendingReward.points}ن لـ ${pendingReward.playerName})`
                    : ' (الكلمة الحالية على الطاولة)'}
                </li>
                <li>
                  • سياسة أوراق اليد عند الرفض (`rejectedWordInventoryPolicy`):{' '}
                  <strong style={{ color: 'var(--h-accent-gold)' }}>
                    {policies.rejectedWordInventoryPolicy === 'restore_previous_hand'
                      ? 'استرجاع اليد السابقة قبل الكلمة'
                      : 'بقاء اليد بعد الاستهلاك'}
                  </strong>
                </li>
                <li>
                  • سياسة كسر التعادل (`tieBreakerPolicy`):{' '}
                  <strong style={{ color: 'var(--h-accent-gold)' }}>
                    {policies.tieBreakerPolicy === 'favor_accused'
                      ? 'لصالح المتهم (صاحب الكلمة)'
                      : 'قرار المضيف'}
                  </strong>
                </li>
                <li>
                  • تكلفة الاعتراض الخاطئ (`falseChallengePolicy`):{' '}
                  <strong style={{ color: 'var(--h-accent-gold)' }}>
                    {policies.falseChallengePolicy === 'lose_attempt_only_on_fail'
                      ? 'خصم محاولة عند فشل الاعتراض فقط'
                      : 'خصم محاولة في كل اعتراض'}
                  </strong>
                </li>
              </ul>
            </div>

            {/* Two Provisional Simulation Buttons + Close Button */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => simulateProvisionalCourtDecision('accepted')}
                className="w-full h-btn-primary py-3 px-4 rounded-xl text-xs sm:text-sm font-black"
              >
                ✅ محاكاة قبول الكلمة (تثبيت النقاط المعلقة)
              </button>

              <button
                type="button"
                onClick={() => simulateProvisionalCourtDecision('rejected')}
                className="w-full h-btn-danger py-3 px-4 rounded-xl text-xs sm:text-sm font-black"
              >
                ❌ محاكاة رفض الكلمة [PROVISIONAL Rollback]
              </button>

              <button
                type="button"
                onClick={closeChallengePreview}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-extrabold h-card-elevated hover:opacity-90"
              >
                إغلاق المعاينة
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ActiveMatchScreen;

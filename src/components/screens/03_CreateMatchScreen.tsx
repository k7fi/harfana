import React, { useState } from 'react';
import { SEED_WORDS_BY_LENGTH } from '../../constants/seedWords';
import { useGameStore } from '../../store/useGameStore';

export const CreateMatchScreen: React.FC = () => {
  const settings = useGameStore((s) => s.settings);
  const roomCode = useGameStore((s) => s.roomCode);
  const setPhase = useGameStore((s) => s.setPhase);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const updateProvisionalPolicies = useGameStore((s) => s.updateProvisionalPolicies);
  const startMatchFromLobby = useGameStore((s) => s.startMatchFromLobby);

  const [advancedOpen, setAdvancedOpen] = useState<boolean>(false);

  const seedPreviewList = SEED_WORDS_BY_LENGTH[settings.wordLength] ?? SEED_WORDS_BY_LENGTH[3];
  const primarySeedPreview = seedPreviewList[0] ?? 'بيت';
  const policies = settings.provisionalPolicies;

  return (
    <section
      dir="rtl"
      aria-label="إعدادات المجلس المخصصة بنظام الإفصاح التدريجي"
      className="space-y-4"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h2 className="text-lg sm:text-xl font-black">
            🛠️ إعداد المجلس المخصص (الإفصاح التدريجي)
          </h2>
          <p className="text-xs font-bold" style={{ color: 'var(--h-text-muted)' }}>
            الإعدادات الأساسية جاهزة أمامك، والسياسات المتقدمة مطوية اختيارياً لراحة المضيف
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPhase('home')}
          className="px-3 py-1.5 rounded-xl text-xs font-extrabold h-card-elevated hover:opacity-90"
        >
          → الرئيسية
        </button>
      </div>

      {/* LEVEL 1: PRIMARY VISIBLE SETTINGS */}
      <div className="h-surface-card p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span
            className="text-xs sm:text-sm font-black"
            style={{ color: 'var(--h-accent-primary)' }}
          >
            1. الإعدادات الأساسية للمباراة (مرئية دائماً)
          </span>
          <span className="px-2.5 py-1 rounded-xl text-xs font-extrabold h-card-elevated">
            معاينة كلمة البداية ({settings.wordLength} حروف): «{primarySeedPreview}»
          </span>
        </div>

        {/* Game Mode */}
        <div className="space-y-1.5">
          <div className="text-xs font-extrabold">طور اللعب:</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => updateSettings({ gameMode: 'inventory' })}
              className={`p-3 rounded-xl text-xs text-right border-2 transition-all ${
                settings.gameMode === 'inventory' ? 'h-btn-primary' : 'h-card-elevated'
              }`}
            >
              <div className="font-black text-sm">🃏 طور أوراق الحروف (7 أوراق)</div>
              <div className="opacity-85 mt-0.5">
                نقاط حسب ندرة الحرف (+10 / +15 / +20 / +35) من أصل 30 حرفاً عربياً
              </div>
            </button>

            <button
              type="button"
              onClick={() => updateSettings({ gameMode: 'open' })}
              className={`p-3 rounded-xl text-xs text-right border-2 transition-all ${
                settings.gameMode === 'open' ? 'h-btn-primary' : 'h-card-elevated'
              }`}
            >
              <div className="font-black text-sm">⌨️ الوضع الحر (30 حرف)</div>
              <div className="opacity-85 mt-0.5">
                لوحة الـ 30 حرفاً شاملة (ة) و (ى) متاحة بالكامل (+10 نقاط لكل كلمة)
              </div>
            </button>
          </div>
        </div>

        {/* Word Length + Live Seed Preview */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
            <span className="font-extrabold">طول الكلمة الثابت طوال المباراة:</span>
            <span style={{ color: 'var(--h-text-muted)' }}>
              أمثلة البذور: {seedPreviewList.slice(0, 4).join(' • ')}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {([3, 4, 5, 6] as const).map((len) => (
              <button
                key={len}
                type="button"
                onClick={() => updateSettings({ wordLength: len })}
                className={`py-2.5 rounded-xl text-xs sm:text-sm font-black border transition-all ${
                  settings.wordLength === len ? 'h-btn-primary' : 'h-card-elevated'
                }`}
              >
                {len} حروف
              </button>
            ))}
          </div>
        </div>

        {/* Turn Duration & Winning Score */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-extrabold">مدة الدور لكل لاعب:</div>
            <div className="grid grid-cols-4 gap-1.5">
              {([10, 15, 20, 30] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => updateSettings({ turnDurationSec: sec })}
                  className={`py-2 rounded-xl text-xs font-black border transition-all ${
                    settings.turnDurationSec === sec ? 'h-btn-primary' : 'h-card-elevated'
                  }`}
                >
                  {sec} ثانية
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-extrabold">نقاط الفوز المستهدفة:</div>
            <div className="grid grid-cols-3 gap-1.5">
              {([100, 150, 250] as const).map((score) => (
                <button
                  key={score}
                  type="button"
                  onClick={() => updateSettings({ winningScore: score })}
                  className={`py-2 rounded-xl text-xs font-black border transition-all ${
                    settings.winningScore === score ? 'h-btn-primary' : 'h-card-elevated'
                  }`}
                >
                  {score} نقطة
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Match Duration including Unlimited (Correction 5: maxMatchDurationMin: null) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-extrabold">الحد الأقصى لوقت المباراة:</span>
            <span className="font-bold" style={{ color: 'var(--h-accent-gold)' }}>
              {settings.maxMatchDurationMin === null
                ? '♾️ وقت مفتوح حتى بلوغ نقاط الفوز'
                : `⏱️ ${settings.maxMatchDurationMin} دقائق`}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {([5, 10, 15] as const).map((min) => (
              <button
                key={min}
                type="button"
                onClick={() => updateSettings({ maxMatchDurationMin: min })}
                className={`py-2.5 rounded-xl text-xs font-black border transition-all ${
                  settings.maxMatchDurationMin === min ? 'h-btn-primary' : 'h-card-elevated'
                }`}
              >
                {min} د
              </button>
            ))}

            <button
              type="button"
              onClick={() => updateSettings({ maxMatchDurationMin: null })}
              className={`py-2.5 rounded-xl text-xs font-black border transition-all ${
                settings.maxMatchDurationMin === null ? 'h-btn-primary' : 'h-card-elevated'
              }`}
            >
              ♾️ وقت مفتوح
            </button>
          </div>
        </div>
      </div>

      {/* LEVEL 2: COLLAPSIBLE ACCORDION FOR ADVANCED & PROVISIONAL POLICIES */}
      <div className="h-surface-card p-4 sm:p-5 space-y-3">
        <button
          type="button"
          onClick={() => setAdvancedOpen((prev) => !prev)}
          aria-expanded={advancedOpen}
          className="w-full flex items-center justify-between gap-2 text-right font-black text-xs sm:text-sm"
        >
          <span>⚙️ إعدادات المجلس المتقدمة والسياسات المؤقتة</span>
          <span className="px-3 py-1 rounded-xl text-xs font-extrabold h-card-elevated">
            {advancedOpen ? 'إخفاء ▲' : 'عرض الإعدادات المتقدمة ▼'}
          </span>
        </button>

        {advancedOpen && (
          <div
            className="pt-3 border-t space-y-4 text-xs"
            style={{ borderColor: 'var(--h-border)' }}
          >
            {/* Subsection A: Approved Arabic Orthography Toggles */}
            <div className="space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="font-black text-xs sm:text-sm">
                  قواعد الإملاء العربي الهجين المعتمدة
                </span>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-black border"
                  style={{
                    background: 'rgba(29, 211, 176, 0.16)',
                    borderColor: 'var(--h-accent-mint)',
                    color: 'var(--h-accent-mint)',
                  }}
                >
                  APPROVED
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => updateSettings({ unifyHamza: !settings.unifyHamza })}
                  aria-pressed={settings.unifyHamza}
                  className="h-card-elevated p-3 flex items-center justify-between gap-2 text-right"
                >
                  <div>
                    <div className="font-extrabold">دمج الهمزات (أ، إ، آ = ا)</div>
                    <div className="text-[11px]" style={{ color: 'var(--h-text-muted)' }}>
                      منع التكرار الشكلي للكلمات ذات الهمزات المختلفة
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-black border border-emerald-400/50 text-emerald-300">
                      APPROVED
                    </span>
                    <span className="font-black text-sm">
                      {settings.unifyHamza ? '✅ مفعّل' : '⬜ معطّل'}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateSettings({ flexibleTaMarbuta: !settings.flexibleTaMarbuta })
                  }
                  aria-pressed={settings.flexibleTaMarbuta}
                  className="h-card-elevated p-3 flex items-center justify-between gap-2 text-right"
                >
                  <div>
                    <div className="font-extrabold">مرونة التاء المربوطة والهاء (ة / ه)</div>
                    <div className="text-[11px]" style={{ color: 'var(--h-text-muted)' }}>
                      منع التبديل الصوري بين «ة» و«ه» في نهاية نفس الكلمة
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-black border border-emerald-400/50 text-emerald-300">
                      APPROVED
                    </span>
                    <span className="font-black text-sm">
                      {settings.flexibleTaMarbuta ? '✅ مفعّل' : '⬜ معطّل'}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Subsection B: PROVISIONAL Policies Section (Corrections 1, 2, 3) */}
            <div
              className="p-3.5 rounded-2xl border-2 space-y-3"
              style={{
                background: 'rgba(255, 200, 61, 0.08)',
                borderColor: 'var(--h-accent-gold)',
              }}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="font-black text-xs sm:text-sm" style={{ color: 'var(--h-accent-gold)' }}>
                  ⚠️ السياسات المؤقتة (القسم 13) — PROVISIONAL — قيد اعتماد المنتج
                </div>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-black border"
                  style={{
                    background: 'rgba(255, 200, 61, 0.2)',
                    borderColor: 'var(--h-accent-gold)',
                    color: 'var(--h-accent-gold)',
                  }}
                >
                  PROVISIONAL — قيد اعتماد المنتج
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* 1. Alif Maqsura Rarity Points */}
                <div className="h-card-elevated p-3 space-y-2">
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <span className="font-extrabold">
                      نقاط ندرة الألف المقصورة (ى) [PROVISIONAL]
                    </span>
                    <span className="text-[10px] font-black text-amber-300">
                      PROVISIONAL — قيد اعتماد المنتج
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {([10, 15, 20] as const).map((pts) => (
                      <button
                        key={pts}
                        type="button"
                        onClick={() =>
                          updateProvisionalPolicies({ alifMaqsuraRarityPoints: pts })
                        }
                        className={`py-1.5 rounded-lg font-black ${
                          policies.alifMaqsuraRarityPoints === pts
                            ? 'h-btn-primary'
                            : 'h-surface-card'
                        }`}
                      >
                        +{pts} نقطة
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Rejected Word Inventory Rollback Policy */}
                <div className="h-card-elevated p-3 space-y-2">
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <span className="font-extrabold">
                      مصير أوراق اليد عند رفض الكلمة [PROVISIONAL]
                    </span>
                    <span className="text-[10px] font-black text-amber-300">
                      PROVISIONAL — قيد اعتماد المنتج
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateProvisionalPolicies({
                          rejectedWordInventoryPolicy: 'restore_previous_hand',
                        })
                      }
                      className={`py-1.5 px-2 rounded-lg font-extrabold ${
                        policies.rejectedWordInventoryPolicy === 'restore_previous_hand'
                          ? 'h-btn-primary'
                          : 'h-surface-card'
                      }`}
                    >
                      استرجاع اليد السابقة
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateProvisionalPolicies({
                          rejectedWordInventoryPolicy: 'keep_consumed_hand',
                        })
                      }
                      className={`py-1.5 px-2 rounded-lg font-extrabold ${
                        policies.rejectedWordInventoryPolicy === 'keep_consumed_hand'
                          ? 'h-btn-primary'
                          : 'h-surface-card'
                      }`}
                    >
                      بقاء اليد بعد الاستهلاك
                    </button>
                  </div>
                </div>

                {/* 3. Court Tie-Breaker Policy */}
                <div className="h-card-elevated p-3 space-y-2">
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <span className="font-extrabold">
                      سياسة كسر التعادل في المحكمة [PROVISIONAL]
                    </span>
                    <span className="text-[10px] font-black text-amber-300">
                      PROVISIONAL — قيد اعتماد المنتج
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateProvisionalPolicies({ tieBreakerPolicy: 'favor_accused' })
                      }
                      className={`py-1.5 px-2 rounded-lg font-extrabold ${
                        policies.tieBreakerPolicy === 'favor_accused'
                          ? 'h-btn-primary'
                          : 'h-surface-card'
                      }`}
                    >
                      لصالح صاحب الكلمة
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateProvisionalPolicies({ tieBreakerPolicy: 'host_decides' })
                      }
                      className={`py-1.5 px-2 rounded-lg font-extrabold ${
                        policies.tieBreakerPolicy === 'host_decides'
                          ? 'h-btn-primary'
                          : 'h-surface-card'
                      }`}
                    >
                      ترجيح صوت المضيف
                    </button>
                  </div>
                </div>

                {/* 4. False Challenge Cost Policy */}
                <div className="h-card-elevated p-3 space-y-2">
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <span className="font-extrabold">تكلفة الاعتراض الخاطئ [PROVISIONAL]</span>
                    <span className="text-[10px] font-black text-amber-300">
                      PROVISIONAL — قيد اعتماد المنتج
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateProvisionalPolicies({
                          falseChallengePolicy: 'lose_attempt_only_on_fail',
                        })
                      }
                      className={`py-1.5 px-2 rounded-lg font-extrabold ${
                        policies.falseChallengePolicy === 'lose_attempt_only_on_fail'
                          ? 'h-btn-primary'
                          : 'h-surface-card'
                      }`}
                    >
                      خصم عند فشل الطعن فقط
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateProvisionalPolicies({
                          falseChallengePolicy: 'always_lose_attempt',
                        })
                      }
                      className={`py-1.5 px-2 rounded-lg font-extrabold ${
                        policies.falseChallengePolicy === 'always_lose_attempt'
                          ? 'h-btn-primary'
                          : 'h-surface-card'
                      }`}
                    >
                      خصم بكل اعتراض
                    </button>
                  </div>
                </div>

                {/* 5. Draw Letter Cost Policy */}
                <div className="h-card-elevated p-3 space-y-2">
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <span className="font-extrabold">
                      سياسة سحب حرف جديد (-2ن) [PROVISIONAL]
                    </span>
                    <span className="text-[10px] font-black text-amber-300">
                      PROVISIONAL — قيد اعتماد المنتج
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateProvisionalPolicies({
                          drawLetterCostPolicy: 'require_min_2_points',
                        })
                      }
                      className={`py-1.5 px-2 rounded-lg font-extrabold ${
                        policies.drawLetterCostPolicy === 'require_min_2_points'
                          ? 'h-btn-primary'
                          : 'h-surface-card'
                      }`}
                    >
                      يتطلب رصيد 2ن+
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateProvisionalPolicies({
                          drawLetterCostPolicy: 'allow_at_zero',
                        })
                      }
                      className={`py-1.5 px-2 rounded-lg font-extrabold ${
                        policies.drawLetterCostPolicy === 'allow_at_zero'
                          ? 'h-btn-primary'
                          : 'h-surface-card'
                      }`}
                    >
                      مسموح عند الصفر
                    </button>
                  </div>
                </div>

                {/* 6. Starting Score Buffer */}
                <div className="h-card-elevated p-3 space-y-2">
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <span className="font-extrabold">رصيد البداية الاحتياطي [PROVISIONAL]</span>
                    <span className="text-[10px] font-black text-amber-300">
                      PROVISIONAL — قيد اعتماد المنتج
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {([0, 50, 100] as const).map((startPts) => (
                      <button
                        key={startPts}
                        type="button"
                        onClick={() => updateSettings({ startingScore: startPts })}
                        className={`py-1.5 rounded-lg font-black ${
                          settings.startingScore === startPts
                            ? 'h-btn-primary'
                            : 'h-surface-card'
                        }`}
                      >
                        {startPts} نقطة
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action CTAs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setPhase('lobby')}
          className="h-btn-primary py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-black"
        >
          🛋️ افتح صالة الانتظار (#{roomCode})
        </button>

        <button
          type="button"
          onClick={() => startMatchFromLobby()}
          className="h-btn-gold py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-black"
        >
          🔥 ابدأ المباراة مباشرة
        </button>
      </div>
    </section>
  );
};

export default CreateMatchScreen;

import React from 'react';
import { useGameStore } from '../../store/useGameStore';

const ONLINE_MAJLIS_FRIENDS = [
  { id: 'f1', name: 'فهد 🔥', status: 'جاهز للعب', avatar: '🦅' },
  { id: 'f2', name: 'نورة ✨', status: 'في صالة الانتظار', avatar: '🌙' },
  { id: 'f3', name: 'خالد 🎯', status: 'متصل الآن', avatar: '⚡' },
];

export const HomeScreen: React.FC = () => {
  const settings = useGameStore((s) => s.settings);
  const roomCode = useGameStore((s) => s.roomCode);
  const setPhase = useGameStore((s) => s.setPhase);
  const startQuickPlay = useGameStore((s) => s.startQuickPlay);
  const openCustomPlay = useGameStore((s) => s.openCustomPlay);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const showToast = useGameStore((s) => s.showToast);

  const togglePreferredMode = () => {
    const nextMode = settings.gameMode === 'inventory' ? 'open' : 'inventory';
    updateSettings({ gameMode: nextMode });
    showToast(
      nextMode === 'inventory'
        ? 'تم التبديل إلى طور أوراق الحروف (7 أوراق)'
        : 'تم التبديل إلى الوضع الحر (30 حرفاً شاملة ة و ى)',
      'info',
    );
  };

  return (
    <section dir="rtl" aria-label="الشاشة الرئيسية" className="space-y-3.5">
      <p className="text-xs font-bold">MOCK: معاينة محلية؛ الملف الشخصي والأصدقاء والدعوات بيانات تجريبية</p>
      {/* 1. Player Identity Header Card */}
      <div className="h-surface-card p-3.5 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl border-2 shrink-0"
            style={{
              borderColor: 'var(--h-accent-gold)',
              background: 'var(--h-bg-surface)',
            }}
          >
            👩‍🎨
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-black text-sm sm:text-base">
                👩‍🎨 سارة • مؤلفة القواميس 😂 • المستوى 14 • 🪙 1,450
              </span>
            </div>
            <div className="text-xs mt-0.5" style={{ color: 'var(--h-text-muted)' }}>
              مضيفة المجلس • جاهزة لجولة كلمات عربية سريعة
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPhase('splash')}
            className="px-3 py-1.5 rounded-xl text-xs font-extrabold h-card-elevated hover:opacity-90"
          >
            🎬 شاشة الترحيب
          </button>
          <button
            type="button"
            onClick={openCustomPlay}
            className="px-3 py-1.5 rounded-xl text-xs font-extrabold h-card-elevated hover:opacity-90"
          >
            ⚙️ إعدادات المجلس
          </button>
        </div>
      </div>

      {/* 2. Hero Banner Card with Quick Mode Toggle */}
      <div
        className="h-surface-card p-4 sm:p-5 space-y-4 relative overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, rgba(91, 46, 255, 0.22), rgba(45, 156, 255, 0.14), var(--h-bg-glass))',
        }}
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-extrabold border mb-1.5"
              style={{
                background: 'var(--h-bg-surface)',
                borderColor: 'var(--h-border)',
                color: 'var(--h-accent-gold)',
              }}
            >
              ✨ بدون قاموس آلي • الحكم لأهل المجلس
            </span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              حرفنة — سهرة الكلمات العربية
            </h2>
            <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--h-text-muted)' }}>
              اختر طور اللعب المفضل وانطلق فوراً أو خصص قوانين جلستك بالتفصيل
            </p>
          </div>

          {/* Quick Mode Toggle */}
          <div
            className="flex items-center gap-1.5 p-1 rounded-2xl border"
            style={{
              background: 'var(--h-bg-primary)',
              borderColor: 'var(--h-border)',
            }}
          >
            <button
              type="button"
              onClick={() => updateSettings({ gameMode: 'inventory' })}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                settings.gameMode === 'inventory' ? 'h-btn-primary' : 'hover:opacity-85'
              }`}
            >
              🃏 طور أوراق الحروف
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ gameMode: 'open' })}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                settings.gameMode === 'open' ? 'h-btn-primary' : 'hover:opacity-85'
              }`}
            >
              ⌨️ الوضع الحر (30 حرف)
            </button>
          </div>
        </div>

        {/* Two Prominent Entry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Card 1: Quick Play */}
          <div className="h-card-elevated p-4 flex flex-col justify-between gap-3 border-2">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-base sm:text-lg font-black">⚡ لعب سريع (Quick Play)</span>
                <span
                  className="text-[11px] font-black px-2 py-0.5 rounded-full"
                  style={{
                    background: 'rgba(29, 211, 176, 0.18)',
                    color: 'var(--h-accent-mint)',
                  }}
                >
                  بضغطة زر
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--h-text-muted)' }}>
                انطلق فوراً بإعدادات السهرة القياسية (3 حروف • 15 ثانية • 150 نقطة)
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => startQuickPlay()}
                className="flex-1 h-btn-primary py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black"
              >
                🚀 ابدأ اللعب السريع الآن
              </button>
              <button
                type="button"
                onClick={() => setPhase('play_select')}
                className="py-2.5 px-3 rounded-xl text-xs font-extrabold h-card hover:opacity-90"
              >
                تعديل سريع
              </button>
            </div>
          </div>

          {/* Card 2: Custom Play */}
          <div className="h-card-elevated p-4 flex flex-col justify-between gap-3 border-2">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-base sm:text-lg font-black">🛠️ جلسة مخصصة (Custom Play)</span>
                <span
                  className="text-[11px] font-black px-2 py-0.5 rounded-full"
                  style={{
                    background: 'rgba(255, 200, 61, 0.2)',
                    color: 'var(--h-accent-gold)',
                  }}
                >
                  إفصاح تدريجي
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--h-text-muted)' }}>
                تحكم بطول الكلمة، وقت الدور، وإعدادات المجلس المتقدمة
              </p>
            </div>

            <button
              type="button"
              onClick={openCustomPlay}
              className="w-full h-btn-gold py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black"
            >
              ⚙️ تخصيص إعدادات الجلسة
            </button>
          </div>
        </div>

        {/* Secondary Navigation Button */}
        <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
          <button
            type="button"
            onClick={() => setPhase('play_select')}
            className="px-3.5 py-2 rounded-xl text-xs font-extrabold h-card-elevated hover:opacity-90 flex items-center gap-1.5"
          >
            <span>🎯 مقارنة اللعب السريع والمخصص</span>
          </button>

          <button
            type="button"
            onClick={togglePreferredMode}
            className="px-3 py-1.5 rounded-xl text-xs font-bold h-card-elevated hover:opacity-90"
          >
            الطور النشط:{' '}
            {settings.gameMode === 'inventory'
              ? '🃏 طور أوراق الحروف (7)'
              : '⌨️ الوضع الحر (30 حرفاً)'}
          </button>
        </div>
      </div>

      {/* 3. Room Code / QR Join Bar */}
      <div className="h-surface-card p-3.5 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg h-card-elevated font-black">
            📲
          </div>
          <div>
            <div className="text-xs sm:text-sm font-black">
              انضم بكود الغرفة أو رمز QR السريع:{' '}
              <span style={{ color: 'var(--h-accent-gold)' }}>#{roomCode}</span>
            </div>
            <div className="text-xs" style={{ color: 'var(--h-text-muted)' }}>
              شارك الكود مع أصدقائك في المجلس للانضمام المباشر بدون تسجيل معقد
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPhase('lobby')}
          className="h-btn-primary px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black"
        >
          ادخل صالة الانتظار ⬅️
        </button>
      </div>

      {/* 4. Online Majlis Friends Strip */}
      <div className="h-surface-card p-3.5 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-extrabold">🟢 أصدقاء المجلس المتصلون الآن (3)</span>
          <span className="font-bold" style={{ color: 'var(--h-accent-sky)' }}>
            دعوة فورية إلى الغرفة #{roomCode}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {ONLINE_MAJLIS_FRIENDS.map((friend) => (
            <div
              key={friend.id}
              className="h-card-elevated p-2.5 flex items-center justify-between gap-2 text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="text-base">{friend.avatar}</span>
                <div>
                  <div className="font-extrabold">{friend.name}</div>
                  <div className="text-[11px]" style={{ color: 'var(--h-text-muted)' }}>
                    {friend.status}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  showToast(`[محاكاة MOCK] دعوة المجلس (#${roomCode}) إلى ${friend.name}`, 'success')
                }
                className="px-2.5 py-1 rounded-lg font-extrabold h-btn-primary text-[11px]"
              >
                + دعوة
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeScreen;

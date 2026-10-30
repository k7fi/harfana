import React from 'react';
import type { ToastMessage } from '../../types/game.types';

export interface ToastBannerProps {
  toast: ToastMessage | null;
  onDismiss?: () => void;
}

const TOAST_STYLE_MAP: Record<
  ToastMessage['type'],
  { badge: string; icon: string; borderColor: string; bgGradient: string; textColor: string }
> = {
  info: {
    badge: 'معلومة',
    icon: '💡',
    borderColor: '#2D9CFF',
    bgGradient: 'linear-gradient(90deg, rgba(45, 156, 255, 0.22), rgba(91, 46, 255, 0.22))',
    textColor: 'var(--h-text-primary)',
  },
  success: {
    badge: 'تم بنجاح',
    icon: '✅',
    borderColor: '#1DD3B0',
    bgGradient: 'linear-gradient(90deg, rgba(29, 211, 176, 0.24), rgba(16, 185, 129, 0.16))',
    textColor: 'var(--h-text-primary)',
  },
  warning: {
    badge: 'تنبيه',
    icon: '⚠️',
    borderColor: '#FFC83D',
    bgGradient: 'linear-gradient(90deg, rgba(255, 200, 61, 0.24), rgba(245, 158, 11, 0.16))',
    textColor: 'var(--h-text-primary)',
  },
  error: {
    badge: 'خطأ',
    icon: '🚨',
    borderColor: '#FF3B5C',
    bgGradient: 'linear-gradient(90deg, rgba(255, 59, 92, 0.26), rgba(185, 28, 28, 0.20))',
    textColor: 'var(--h-text-primary)',
  },
  provisional: {
    badge: 'PROVISIONAL • قاعدة معلقة',
    icon: '🧪',
    borderColor: '#FFC83D',
    bgGradient: 'linear-gradient(90deg, rgba(255, 200, 61, 0.28), rgba(91, 46, 255, 0.24))',
    textColor: 'var(--h-text-primary)',
  },
};

export const ToastBanner: React.FC<ToastBannerProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  const meta = TOAST_STYLE_MAP[toast.type] ?? TOAST_STYLE_MAP.info;

  return (
    <div
      dir="rtl"
      role="status"
      aria-live="polite"
      className="w-full rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-bold border-2 flex items-center justify-between gap-2 shadow-lg transition-all"
      style={{
        background: meta.bgGradient,
        borderColor: meta.borderColor,
        color: meta.textColor,
      }}
    >
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-base leading-none">{meta.icon}</span>
        <span
          className="px-2 py-0.5 rounded-full text-[11px] font-black border"
          style={{
            borderColor: meta.borderColor,
            background: 'var(--h-bg-surface)',
            color: toast.type === 'provisional' ? 'var(--h-accent-gold)' : 'var(--h-text-primary)',
          }}
        >
          {meta.badge}
        </span>
        <span className="font-extrabold">{toast.text}</span>
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="إغلاق الإشعار"
          className="px-2 py-1 rounded-lg text-xs font-black hover:opacity-80 transition-opacity shrink-0"
          style={{
            background: 'var(--h-bg-surface)',
            color: 'var(--h-text-muted)',
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
};

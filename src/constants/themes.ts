import type { VisualTheme } from '../types/game.types';

export interface ThemeMeta {
  id: VisualTheme;
  nameAr: string;
  nameEn: string;
  subtitleAr: string;
  badgeAr: string;
  accentColor: string;
}

export const BRAND_COLORS = {
  electricPurple: '#5B2EFF',
  skyBlue: '#2D9CFF',
  mintGreen: '#1DD3B0',
  goldenYellow: '#FFC83D',
  coralRed: '#FF3B5C',
  majlisEmerald: '#0E2F25',
  majlisIvory: '#FFF8E7',
  minimalInk: '#18181B',
  minimalPaper: '#F6F4EE',
} as const;

export const THEMES: Array<ThemeMeta> = [
  {
    id: 'neon',
    nameAr: '⚡ نيون بلاي',
    nameEn: 'Neon Play',
    subtitleAr: 'ليالي نيون حماسية وتوهج تنافسي',
    badgeAr: 'حماسي',
    accentColor: '#1DD3B0',
  },
  {
    id: 'majlis',
    nameAr: '☕ المجلس الفاخر',
    nameEn: 'Premium Majlis',
    subtitleAr: 'طاولة الديوان الفاخرة وبلاطات عاجية مريحة للعين',
    badgeAr: 'موصى به للمجلس',
    accentColor: '#FFC83D',
  },
  {
    id: 'minimal',
    nameAr: '✨ البساطة العصرية',
    nameEn: 'Modern Minimal',
    subtitleAr: 'صفاء الحروف المقروء وتباين نهاري ناصع',
    badgeAr: 'أعلى وضوح',
    accentColor: '#5B2EFF',
  },
];

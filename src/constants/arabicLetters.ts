import type { ArabicLetterRarityTier, ProvisionalRulePolicies } from '../types/game.types';

/**
 * Approved 30-letter Arabic selectable set for Harfana (حرفنة).
 * Includes the 28 standard Hijai letters plus 'ة' (Ta Marbuta) and 'ى' (Alif Maqsura).
 * Never slice this array to 28 — all 30 letters must remain selectable in both Open and Inventory modes.
 */
export const ARABIC_30_LETTERS: readonly string[] = [
  'ا',
  'ب',
  'ت',
  'ث',
  'ج',
  'ح',
  'خ',
  'د',
  'ذ',
  'ر',
  'ز',
  'س',
  'ش',
  'ص',
  'ض',
  'ط',
  'ظ',
  'ع',
  'غ',
  'ف',
  'ق',
  'ك',
  'ل',
  'م',
  'ن',
  'ه',
  'و',
  'ي',
  'ة',
  'ى',
] as const;

export const BASE_LETTER_RARITY: Record<
  string,
  {
    points: 10 | 15 | 20 | 35;
    tier: ArabicLetterRarityTier;
    isProvisionalRarity?: boolean;
  }
> = {
  // GDD v2.0 §4.3 approved weights (grouped below for historical continuity)
  ا: { points: 10, tier: 'common' },
  ب: { points: 10, tier: 'common' },
  ت: { points: 10, tier: 'common' },
  ر: { points: 10, tier: 'common' },
  س: { points: 10, tier: 'common' },
  ع: { points: 10, tier: 'common' },
  ف: { points: 20, tier: 'medium' },
  ق: { points: 20, tier: 'medium' },
  ك: { points: 20, tier: 'medium' },
  ل: { points: 10, tier: 'common' },
  م: { points: 10, tier: 'common' },
  ن: { points: 10, tier: 'common' },
  ه: { points: 20, tier: 'medium' },
  و: { points: 10, tier: 'common' },
  ي: { points: 10, tier: 'common' },

  // Special ة (+15); medium letters (+20)
  ج: { points: 20, tier: 'medium' },
  ح: { points: 20, tier: 'medium' },
  د: { points: 20, tier: 'medium' },
  ش: { points: 20, tier: 'medium' },
  ص: { points: 20, tier: 'medium' },
  ط: { points: 20, tier: 'medium' },
  ة: { points: 15, tier: 'medium' },

  // Rare (+35)
  خ: { points: 35, tier: 'rare' },
  ذ: { points: 35, tier: 'rare' },
  ز: { points: 35, tier: 'rare' },
  ض: { points: 35, tier: 'rare' },
  غ: { points: 35, tier: 'rare' },

  // Rare (+35)
  ث: { points: 35, tier: 'rare' },
  ظ: { points: 35, tier: 'rare' },

  // PROVISIONAL (Section 13.7): 'ى' (Alif Maqsura) rarity points are provisional pending owner sign-off
  ى: { points: 15, tier: 'provisional', isProvisionalRarity: true },
};

/**
 * Returns rarity points and provisional metadata for a given Arabic letter.
 * Note (Correction 1): 'ى' rarity points are PROVISIONAL and read dynamically from `policies.alifMaqsuraRarityPoints`.
 */
export function getLetterRarityMeta(
  letter: string,
  policies?: Pick<ProvisionalRulePolicies, 'alifMaqsuraRarityPoints'>,
): {
  points: 10 | 15 | 20 | 35;
  isProvisional: boolean;
  tier: ArabicLetterRarityTier;
} {
  if (letter === 'ى') {
    const dynamicPoints = policies?.alifMaqsuraRarityPoints ?? 15;
    return {
      points: dynamicPoints,
      isProvisional: true,
      tier: 'provisional',
    };
  }

  const normalizedKey = ['أ', 'إ', 'آ', 'ٱ'].includes(letter) ? 'ا' : letter;
  const entry = BASE_LETTER_RARITY[normalizedKey];

  if (!entry) {
    return {
      points: 10,
      isProvisional: false,
      tier: 'common',
    };
  }

  return {
    points: entry.points,
    isProvisional: Boolean(entry.isProvisionalRarity),
    tier: entry.tier,
  };
}

/**
 * Draws a random hand of Arabic letters from the full 30-letter pool.
 */
export function drawRandomHand(count = 7, excludeLetters: string[] = []): string[] {
  const excluded = new Set(excludeLetters);
  const available = ARABIC_30_LETTERS.filter((letter) => !excluded.has(letter));
  const pool = available.length >= count ? [...available] : [...ARABIC_30_LETTERS];

  // Fisher-Yates shuffle on copy
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = pool[i];
    pool[i] = pool[j];
    pool[j] = temp;
  }

  return pool.slice(0, count);
}

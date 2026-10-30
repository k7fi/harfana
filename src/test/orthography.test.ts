import { describe, expect, it } from 'vitest';
import { ARABIC_30_LETTERS, getLetterRarityMeta } from '../constants/arabicLetters';
import { QUICK_PLAY_SETTINGS } from '../mocks/sampleRoomData';
import {
  isWordInHistory,
  validateRoomSettings,
  validateSingleLetterSubstitution,
} from '../utils/arabicOrthography';

describe('ARABIC_30_LETTERS & Rarity Metadata', () => {
  it('contains exact length 30 (never truncated to 28) and includes ة and ى', () => {
    expect(ARABIC_30_LETTERS).toHaveLength(30);
    expect(ARABIC_30_LETTERS).toContain('ة');
    expect(ARABIC_30_LETTERS).toContain('ى');
  });

  it('marks ى as isProvisional: true and respects configurable alifMaqsuraRarityPoints (10, 15, 20)', () => {
    const defaultMeta = getLetterRarityMeta('ى');
    expect(defaultMeta.isProvisional).toBe(true);
    expect(defaultMeta.points).toBe(15);
    expect(defaultMeta.tier).toBe('provisional');

    expect(getLetterRarityMeta('ى', { alifMaqsuraRarityPoints: 10 })).toEqual({
      points: 10,
      isProvisional: true,
      tier: 'provisional',
    });

    expect(getLetterRarityMeta('ى', { alifMaqsuraRarityPoints: 15 })).toEqual({
      points: 15,
      isProvisional: true,
      tier: 'provisional',
    });

    expect(getLetterRarityMeta('ى', { alifMaqsuraRarityPoints: 20 })).toEqual({
      points: 20,
      isProvisional: true,
      tier: 'provisional',
    });

    const taMarbutaMeta = getLetterRarityMeta('ة');
    expect(taMarbutaMeta.isProvisional).toBe(false);
    expect(taMarbutaMeta.points).toBe(15);
  });
});

describe('validateSingleLetterSubstitution', () => {
  it('accepts valid single-letter Arabic substitutions of the same length', () => {
    const defaultOpts = { unifyHamza: true, flexibleTaMarbuta: true };

    expect(validateSingleLetterSubstitution('بيت', 'زيت', defaultOpts)).toEqual({
      valid: true,
      changedIndex: 0,
    });

    expect(validateSingleLetterSubstitution('حيت', 'خيت', defaultOpts)).toEqual({
      valid: true,
      changedIndex: 0,
    });

    expect(
      validateSingleLetterSubstitution('سفره', 'سفرة', {
        unifyHamza: true,
        flexibleTaMarbuta: false,
      }),
    ).toEqual({
      valid: true,
      changedIndex: 3,
    });

    expect(validateSingleLetterSubstitution('هدى', 'ندى', defaultOpts)).toEqual({
      valid: true,
      changedIndex: 0,
    });
  });

  it('rejects words with different length, 0 changed letters, or 2+ changed letters', () => {
    const defaultOpts = { unifyHamza: true, flexibleTaMarbuta: true };

    const diffLength = validateSingleLetterSubstitution('بيت', 'بيوت', defaultOpts);
    expect(diffLength.valid).toBe(false);
    expect(diffLength.changedIndex).toBe(-1);

    const zeroChanged = validateSingleLetterSubstitution('بيت', 'بيت', defaultOpts);
    expect(zeroChanged.valid).toBe(false);
    expect(zeroChanged.changedIndex).toBe(-1);

    const twoChanged = validateSingleLetterSubstitution('بيت', 'جبل', defaultOpts);
    expect(twoChanged.valid).toBe(false);
    expect(twoChanged.changedIndex).toBe(-1);
  });

  it('rejects purely orthographic swaps when flexibility is enabled', () => {
    const taMarbutaSwap = validateSingleLetterSubstitution('مكتبة', 'مكتبه', {
      unifyHamza: false,
      flexibleTaMarbuta: true,
    });
    expect(taMarbutaSwap.valid).toBe(false);
    expect(taMarbutaSwap.changedIndex).toBe(4);

    const hamzaSwap = validateSingleLetterSubstitution('أمل', 'إمل', {
      unifyHamza: true,
      flexibleTaMarbuta: false,
    });
    expect(hamzaSwap.valid).toBe(false);
    expect(hamzaSwap.changedIndex).toBe(0);
  });
});

describe('isWordInHistory', () => {
  it('detects exact duplicates and normalized duplicates', () => {
    const history = ['بيت', 'زيت', 'مكتبة', 'أمل'];

    expect(
      isWordInHistory('زيت', history, {
        unifyHamza: false,
        flexibleTaMarbuta: false,
      }),
    ).toBe(true);

    expect(
      isWordInHistory('مكتبه', history, {
        unifyHamza: false,
        flexibleTaMarbuta: true,
      }),
    ).toBe(true);

    expect(
      isWordInHistory('مكتبه', history, {
        unifyHamza: false,
        flexibleTaMarbuta: false,
      }),
    ).toBe(false);

    expect(
      isWordInHistory('إمل', history, {
        unifyHamza: true,
        flexibleTaMarbuta: false,
      }),
    ).toBe(true);
  });
});

describe('validateRoomSettings', () => {
  it('preserves maxMatchDurationMin: null (unlimited match duration) alongside 5 | 10 | 15', () => {
    const unlimitedResult = validateRoomSettings({
      ...QUICK_PLAY_SETTINGS,
      maxMatchDurationMin: null,
    });
    expect(unlimitedResult.valid).toBe(true);
    expect(unlimitedResult.sanitized.maxMatchDurationMin).toBeNull();
    expect(unlimitedResult.errors).toHaveLength(0);

    for (const duration of [5, 10, 15] as const) {
      const finiteResult = validateRoomSettings({
        ...QUICK_PLAY_SETTINGS,
        maxMatchDurationMin: duration,
      });
      expect(finiteResult.valid).toBe(true);
      expect(finiteResult.sanitized.maxMatchDurationMin).toBe(duration);
    }
  });
});

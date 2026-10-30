import type { RoomSettings } from '../types/game.types';

export interface OrthographyOptions {
  unifyHamza: boolean;
  flexibleTaMarbuta: boolean;
}

const HAMZA_ALEF_FORMS = new Set(['أ', 'إ', 'آ', 'ٱ']);
const ARABIC_DIACRITICS_REGEX = /[\u064B-\u065F\u0670\u0640]/g;

/**
 * Normalizes a single Arabic character according to the room's hybrid orthography rules:
 * - `unifyHamza`: normalizes 'أ' | 'إ' | 'آ' | 'ٱ' -> 'ا'
 * - `flexibleTaMarbuta`: normalizes 'ة' -> 'ه' for comparison & history deduplication
 * - Note: 'ى' (Alif Maqsura) and 'ي' (Ya) always remain distinct selectable characters.
 */
export function normalizeArabicChar(char: string, options: OrthographyOptions): string {
  const cleanChar = char.replace(ARABIC_DIACRITICS_REGEX, '').trim();
  if (!cleanChar) return '';

  if (options.unifyHamza && HAMZA_ALEF_FORMS.has(cleanChar)) {
    return 'ا';
  }

  if (options.flexibleTaMarbuta && cleanChar === 'ة') {
    return 'ه';
  }

  return cleanChar;
}

/**
 * Normalizes an entire Arabic word for comparison and duplicate detection in word history.
 */
export function normalizeArabicWord(word: string, options: OrthographyOptions): string {
  const cleanWord = word.replace(ARABIC_DIACRITICS_REGEX, '').trim();
  return Array.from(cleanWord)
    .map((ch) => normalizeArabicChar(ch, options))
    .join('');
}

/**
 * Validates that `candidateWord` differs from `previousWord` by substituting
 * exactly ONE character slot at the same position, while respecting hybrid orthography rules.
 */
export function validateSingleLetterSubstitution(
  previousWord: string,
  candidateWord: string,
  options: OrthographyOptions,
): { valid: boolean; changedIndex: number; reasonAr?: string } {
  const prevChars = Array.from(previousWord.replace(ARABIC_DIACRITICS_REGEX, '').trim());
  const nextChars = Array.from(candidateWord.replace(ARABIC_DIACRITICS_REGEX, '').trim());

  if (prevChars.length === 0 || nextChars.length === 0) {
    return {
      valid: false,
      changedIndex: -1,
      reasonAr: 'يرجى إدخال كلمة صحيحة غير فارغة',
    };
  }

  if (prevChars.length !== nextChars.length) {
    return {
      valid: false,
      changedIndex: -1,
      reasonAr: `يجب أن تتكون الكلمة من ${prevChars.length} حروف بالضبط`,
    };
  }

  const rawChangedIndices: number[] = [];
  for (let i = 0; i < prevChars.length; i += 1) {
    if (prevChars[i] !== nextChars[i]) {
      rawChangedIndices.push(i);
    }
  }

  if (rawChangedIndices.length === 0) {
    return {
      valid: false,
      changedIndex: -1,
      reasonAr: 'لم يتم تغيير أي حرف في الكلمة',
    };
  }

  if (rawChangedIndices.length > 1) {
    return {
      valid: false,
      changedIndex: -1,
      reasonAr: 'يُسمح بتغيير حرف واحد فقط في كل دور',
    };
  }

  const changedIndex = rawChangedIndices[0];
  const prevNormalized = normalizeArabicChar(prevChars[changedIndex], options);
  const nextNormalized = normalizeArabicChar(nextChars[changedIndex], options);

  if (prevNormalized === nextNormalized) {
    return {
      valid: false,
      changedIndex,
      reasonAr: 'هذا التبديل شكلي فقط ولا يغير الحرف وفق إعدادات الإملاء الحالية',
    };
  }

  return {
    valid: true,
    changedIndex,
  };
}

/**
 * Checks whether a candidate word has already been played in the match history,
 * taking into account the room's `unifyHamza` and `flexibleTaMarbuta` settings.
 */
export function isWordInHistory(
  candidateWord: string,
  historyWords: string[],
  options: OrthographyOptions,
): boolean {
  const normalizedCandidate = normalizeArabicWord(candidateWord, options);
  return historyWords.some(
    (existing) => normalizeArabicWord(existing, options) === normalizedCandidate,
  );
}

/**
 * Replaces the character at `slotIndex` of `currentWord` with `replacementLetter`.
 */
export function buildCandidateWord(
  currentWord: string,
  slotIndex: number,
  replacementLetter: string,
): string {
  const chars = Array.from(currentWord.trim());
  if (slotIndex < 0 || slotIndex >= chars.length) {
    return currentWord;
  }
  const cleanReplacement = Array.from(replacementLetter.trim())[0];
  if (!cleanReplacement) {
    return currentWord;
  }
  chars[slotIndex] = cleanReplacement;
  return chars.join('');
}

/**
 * Validates and sanitizes `RoomSettings`, preserving `maxMatchDurationMin: null`
 * (unlimited match duration / وقت مفتوح) alongside `5 | 10 | 15`.
 */
export function validateRoomSettings(settings: RoomSettings): {
  valid: boolean;
  sanitized: RoomSettings;
  errors: string[];
} {
  const errors: string[] = [];
  const sanitized: RoomSettings = {
    ...settings,
    provisionalPolicies: { ...settings.provisionalPolicies },
  };

  if (![3, 4, 5, 6].includes(sanitized.wordLength)) {
    errors.push('طول الكلمة يجب أن يكون بين 3 و 6 حروف');
    sanitized.wordLength = 3;
  }

  if (![10, 15, 20, 30].includes(sanitized.turnDurationSec)) {
    errors.push('مدة الدور غير صالحة');
    sanitized.turnDurationSec = 15;
  }

  if (![100, 150, 250].includes(sanitized.winningScore)) {
    errors.push('نقاط الفوز غير صالحة');
    sanitized.winningScore = 150;
  }

  if (![0, 50, 100].includes(sanitized.startingScore)) {
    errors.push('رصيد البداية غير صالح');
    sanitized.startingScore = 0;
  }

  if (![-5, -10, -15].includes(sanitized.penaltyPoints)) {
    errors.push('قيمة العقوبة غير صالحة');
    sanitized.penaltyPoints = -10;
  }

  // Correction 5: Preserve full support for `maxMatchDurationMin: null` (unlimited match duration / وقت مفتوح)
  if (
    sanitized.maxMatchDurationMin !== null &&
    ![5, 10, 15].includes(sanitized.maxMatchDurationMin)
  ) {
    errors.push('الحد الأقصى لوقت المباراة يجب أن يكون 5 أو 10 أو 15 دقيقة أو وقت مفتوح');
    sanitized.maxMatchDurationMin = 10;
  }

  if (sanitized.maxPlayers < 2 || sanitized.maxPlayers > 8) {
    errors.push('عدد اللاعبين يجب أن يكون بين 2 و 8');
    sanitized.maxPlayers = Math.min(8, Math.max(2, sanitized.maxPlayers || 4));
  }

  if (sanitized.customSeedWord !== undefined && sanitized.customSeedWord.trim().length > 0) {
    const trimmedSeed = sanitized.customSeedWord.replace(ARABIC_DIACRITICS_REGEX, '').trim();
    const codePoints = Array.from(trimmedSeed);
    if (codePoints.length !== sanitized.wordLength) {
      errors.push(`كلمة البداية المخصصة يجب أن تتكون من ${sanitized.wordLength} حروف بالضبط`);
    } else {
      sanitized.customSeedWord = trimmedSeed;
    }
  } else {
    sanitized.customSeedWord = undefined;
  }

  return {
    valid: errors.length === 0,
    sanitized,
    errors,
  };
}

/**
 * Curated Arabic seed words grouped by exact Unicode code-point length (3, 4, 5, 6).
 * Chosen for rich single-letter substitution branching across common Arabic roots.
 */
export const SEED_WORDS_BY_LENGTH: Record<3 | 4 | 5 | 6, string[]> = {
  3: ['بيت', 'قلم', 'شمس', 'بحر', 'جبل', 'فرح', 'نور', 'ذهب', 'ورد', 'سفر'],
  4: ['كتاب', 'سفرة', 'مجلس', 'نجوم', 'وردة', 'قهوة', 'قارب', 'منزل'],
  5: ['مكتبة', 'سيارة', 'طاولة', 'حديقة', 'قنديل', 'مدرسة', 'نافذة'],
  6: ['طاولات', 'مكتبات', 'برتقال', 'عصفورة', 'سيارات', 'قناديل'],
};

/**
 * Picks a random seed word matching the requested word length.
 */
export function getRandomSeedWord(length: 3 | 4 | 5 | 6): string {
  const words = SEED_WORDS_BY_LENGTH[length] ?? SEED_WORDS_BY_LENGTH[3];
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex] ?? words[0];
}

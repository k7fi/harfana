import type {
  LobbyChatMessage,
  Player,
  ProvisionalRulePolicies,
  RoomSettings,
  WordHistoryEntry,
} from '../types/game.types';

/**
 * PROVISIONAL (Section 13): Default policy values for unresolved product questions.
 * None of these represent finalized court/economy decisions in Milestone 1.
 */
export const DEFAULT_PROVISIONAL_POLICIES: ProvisionalRulePolicies = {
  // PROVISIONAL (Section 13.7 / Correction 1): Rarity points for 'ى' pending product owner approval
  alifMaqsuraRarityPoints: 15,
  // PROVISIONAL (Section 13.3 / Correction 2): Whether rejected word restores previous 7-letter hand
  rejectedWordInventoryPolicy: 'restore_previous_hand',
  // PROVISIONAL (Section 13.1 / Correction 3): Court voting tie-breaker policy
  tieBreakerPolicy: 'favor_accused',
  // PROVISIONAL (Section 13.2 / Correction 3): Whether false challenge deducts attempt only on fail
  falseChallengePolicy: 'lose_attempt_only_on_fail',
  // PROVISIONAL (Section 13.4 / Correction 3): Whether drawing a new letter (-2 pts) requires >= 2 score
  drawLetterCostPolicy: 'require_min_2_points',
};

/**
 * Approved Quick Play default settings (Section 4.1) paired with provisional policy defaults.
 */
export const QUICK_PLAY_SETTINGS: RoomSettings = {
  gameMode: 'inventory',
  wordLength: 3,
  turnDurationSec: 15,
  winningScore: 150,
  startingScore: 0,
  penaltyPoints: -10,
  maxMatchDurationMin: 10,
  maxPlayers: 4,
  challengesPerPlayer: 3,
  allowReplaceOnReject: true,
  unifyHamza: true,
  flexibleTaMarbuta: true,
  provisionalPolicies: { ...DEFAULT_PROVISIONAL_POLICIES },
};

/**
 * Sample players for Lobby & Match Board (Screens 4 & 5).
 * Sara's 7-letter hand deliberately includes 'خ', 'ة', and 'ى' so all 30-letter features
 * and provisional 'ى' rarity behavior can be tested immediately in Milestone 1.
 */
export const INITIAL_SAMPLE_PLAYERS: Player[] = [
  {
    id: 'p1',
    name: 'سارة',
    title: 'قاضي الحروف',
    avatar: '👩‍🎨',
    score: 85,
    isHost: true,
    isReady: true,
    isConnected: true,
    challengesLeft: 3,
    inventory: ['خ', 'ب', 'س', 'ق', 'ظ', 'ة', 'ى'],
    wordsPlayedCount: 4,
    successfulChallenges: 1,
  },
  {
    id: 'p2',
    name: 'فهد',
    title: 'صائد النوادر',
    avatar: '🦅',
    score: 110,
    isHost: false,
    isReady: true,
    isConnected: true,
    challengesLeft: 2,
    inventory: ['م', 'ل', 'ش', 'د', 'ر', 'ع', 'ن'],
    wordsPlayedCount: 5,
    successfulChallenges: 2,
  },
  {
    id: 'p3',
    name: 'نورة',
    title: 'سيدة القوافي',
    avatar: '🌙',
    score: 65,
    isHost: false,
    isReady: true,
    isConnected: true,
    challengesLeft: 3,
    inventory: ['ك', 'ت', 'ف', 'ج', 'و', 'ز', 'ط'],
    wordsPlayedCount: 3,
    successfulChallenges: 0,
  },
  {
    id: 'p4',
    name: 'خالد',
    title: 'حريف الكلمات',
    avatar: '⚡',
    score: 45,
    isHost: false,
    isReady: false,
    isConnected: true,
    challengesLeft: 1,
    inventory: ['ح', 'ص', 'غ', 'ذ', 'ث', 'ي', 'ا'],
    wordsPlayedCount: 2,
    successfulChallenges: 1,
  },
];

export const INITIAL_WORD_HISTORY: WordHistoryEntry[] = [
  {
    id: 'wh-1',
    word: 'بيت',
    playerId: 'system',
    playerName: 'كلمة البداية',
    changedIndex: -1,
    fromLetter: '',
    toLetter: '',
    points: 0,
    status: 'seed',
  },
  {
    id: 'wh-2',
    word: 'زيت',
    playerId: 'p3',
    playerName: 'نورة',
    changedIndex: 0,
    fromLetter: 'ب',
    toLetter: 'ز',
    points: 20,
    status: 'confirmed',
  },
  {
    id: 'wh-3',
    word: 'حيت',
    playerId: 'p2',
    playerName: 'فهد',
    changedIndex: 0,
    fromLetter: 'ز',
    toLetter: 'ح',
    points: 15,
    status: 'confirmed',
  },
];

export const SAMPLE_LOBBY_MESSAGES: LobbyChatMessage[] = [
  {
    id: 'msg-1',
    playerId: 'p1',
    playerName: 'سارة',
    avatar: '👩‍🎨',
    text: 'حياكم الله في غرفة حرفنة! جاهزين؟ 🔥',
    timestamp: 'الآن',
  },
  {
    id: 'msg-2',
    playerId: 'p2',
    playerName: 'فهد',
    avatar: '🦅',
    text: 'جاهز! اليوم ناوي على الحروف النادرة (+35) 💪',
    timestamp: 'الآن',
  },
  {
    id: 'msg-3',
    playerId: 'p3',
    playerName: 'نورة',
    avatar: '🌙',
    text: 'يلا نبدأ، الهمزة والتاء المربوطة مرنة صح؟ ✨',
    timestamp: 'الآن',
  },
];

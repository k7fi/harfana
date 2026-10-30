/**
 * Harfana (حرفنة) — Milestone 1 Shared Domain & UI Types
 *
 * Distinction between APPROVED rules and PROVISIONAL rules (Section 13):
 * - APPROVED: 30 selectable Arabic letters (including 'ة' and 'ى'), hybrid Arabic orthography
 *   (unifyHamza, flexibleTaMarbuta), pending word rewards held until challenge window closes,
 *   unlimited match duration support (maxMatchDurationMin: null), and Quick/Custom Play with
 *   progressive disclosure.
 * - PROVISIONAL: Rarity points for 'ى' (+15 provisional default), inventory rollback after a
 *   rejected word, and all court, challenge, tie-breaking, draw-letter, and starting-score
 *   policies. Final court execution is NOT implemented in Milestone 1.
 */

export type VisualTheme = 'neon' | 'majlis' | 'minimal';
export type GameMode = 'open' | 'inventory';
export type PlayFlowMode = 'quick' | 'custom';

/**
 * Milestone 1 interactive screen phases (Screens 1–5 + Play Select).
 */
export type ScreenPhase =
  | 'splash'
  | 'home'
  | 'play_select'
  | 'create'
  | 'lobby'
  | 'match';

export type ArabicLetterRarityTier = 'common' | 'medium' | 'semi_rare' | 'rare' | 'provisional';

export interface ArabicLetterMeta {
  letter: string;
  points: 10 | 15 | 20 | 35;
  tier: ArabicLetterRarityTier;
  /** True when the rarity score is PROVISIONAL pending product owner approval (e.g. 'ى') */
  isProvisionalRarity?: boolean;
}

export interface Player {
  id: string;
  name: string;
  title: string;
  avatar: string;
  score: number;
  isHost: boolean;
  isReady: boolean;
  isConnected: boolean;
  challengesLeft: number;
  inventory: string[];
  wordsPlayedCount: number;
  successfulChallenges: number;
}

export interface PendingWordReward {
  playerId: string;
  playerName: string;
  word: string;
  previousWord: string;
  changedLetterIndex: number;
  oldLetter: string;
  newLetter: string;
  points: number;
  /**
   * PROVISIONAL: Snapshot of the player's 7-letter hand before submitting the word.
   * Retained to scaffold configurable rollback behavior (`ProvisionalRulePolicies.rejectedWordInventoryPolicy`),
   * which is NOT a finalized product rule yet.
   */
  previousInventorySnapshot: string[];
  /** True if the reward points rely on a PROVISIONAL rarity rule (such as 'ى') */
  usesProvisionalRarity: boolean;
  createdAt: number;
}

/**
 * All unresolved Section 13 policies explicitly labeled PROVISIONAL.
 * None of these represent finalized court/economy decisions in Milestone 1.
 */
export interface ProvisionalRulePolicies {
  /** PROVISIONAL (Section 13.7): Rarity points for 'ى' (Alif Maqsura) pending product approval */
  alifMaqsuraRarityPoints: 10 | 15 | 20;
  /** PROVISIONAL (Section 13.3): Fate of consumed inventory letter if a word is rejected */
  rejectedWordInventoryPolicy: 'restore_previous_hand' | 'keep_consumed_hand';
  /** PROVISIONAL (Section 13.1): Court voting tie-breaker policy */
  tieBreakerPolicy: 'favor_accused' | 'host_decides';
  /** PROVISIONAL (Section 13.2): Whether challenge attempt is deducted on every challenge or only failed ones */
  falseChallengePolicy: 'lose_attempt_only_on_fail' | 'always_lose_attempt';
  /** PROVISIONAL (Section 13.4): Whether drawing a new letter (-2 pts) requires >= 2 score */
  drawLetterCostPolicy: 'require_min_2_points' | 'allow_at_zero';
}

export interface RoomSettings {
  gameMode: GameMode;
  wordLength: 3 | 4 | 5 | 6;
  customSeedWord?: string;
  turnDurationSec: 10 | 15 | 20 | 30;
  winningScore: 100 | 150 | 250;
  /** PROVISIONAL (Section 13.5): Optional starting score buffer */
  startingScore: 0 | 50 | 100;
  penaltyPoints: -5 | -10 | -15;
  /** Supports 5, 10, 15 minutes OR null for unlimited match duration (وقت مفتوح) */
  maxMatchDurationMin: 5 | 10 | 15 | null;
  maxPlayers: number;
  challengesPerPlayer: number;
  allowReplaceOnReject: boolean;
  unifyHamza: boolean;
  flexibleTaMarbuta: boolean;
  /** Explicitly grouped PROVISIONAL policies pending final product owner sign-off */
  provisionalPolicies: ProvisionalRulePolicies;
}

export interface WordHistoryEntry {
  id: string;
  word: string;
  playerId: string;
  playerName: string;
  changedIndex: number;
  fromLetter: string;
  toLetter: string;
  points: number;
  status: 'seed' | 'pending' | 'confirmed' | 'rejected_provisional';
  isProvisionalRarity?: boolean;
}

export interface LobbyChatMessage {
  id: string;
  playerId: string;
  playerName: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'provisional';
  text: string;
}

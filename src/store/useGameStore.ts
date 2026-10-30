import { create } from 'zustand';
import { ARABIC_30_LETTERS, drawRandomHand, getLetterRarityMeta } from '../constants/arabicLetters';
import { getRandomSeedWord, SEED_WORDS_BY_LENGTH } from '../constants/seedWords';
import {
  DEFAULT_PROVISIONAL_POLICIES,
  INITIAL_SAMPLE_PLAYERS,
  INITIAL_WORD_HISTORY,
  QUICK_PLAY_SETTINGS,
  SAMPLE_LOBBY_MESSAGES,
} from '../mocks/sampleRoomData';
import type {
  LobbyChatMessage,
  PendingWordReward,
  Player,
  PlayFlowMode,
  ProvisionalRulePolicies,
  RoomSettings,
  ScreenPhase,
  ToastMessage,
  VisualTheme,
  WordHistoryEntry,
} from '../types/game.types';
import {
  buildCandidateWord,
  isWordInHistory,
  validateRoomSettings,
  validateSingleLetterSubstitution,
} from '../utils/arabicOrthography';
import { playSoundEffect } from '../utils/soundEffects';

export interface GameStoreState {
  phase: ScreenPhase;
  theme: VisualTheme;
  soundEnabled: boolean;
  playFlowMode: PlayFlowMode;
  roomCode: string;
  settings: RoomSettings;
  players: Player[];
  activePlayerId: string;
  currentWord: string;
  selectedSlotIndex: number | null;
  pendingLetter: string | null;
  pendingReward: PendingWordReward | null;
  wordHistory: WordHistoryEntry[];
  lobbyMessages: LobbyChatMessage[];
  remainingTurnSec: number;
  challengePreviewModalOpen: boolean;
  toast: ToastMessage | null;

  // Navigation & UI Actions
  setPhase: (phase: ScreenPhase) => void;
  setTheme: (theme: VisualTheme) => void;
  toggleSound: () => void;
  showToast: (text: string, type?: ToastMessage['type']) => void;
  dismissToast: () => void;

  // Play Flow & Room Settings Actions
  startQuickPlay: (overrides?: Partial<Pick<RoomSettings, 'gameMode' | 'wordLength'>>) => void;
  openCustomPlay: () => void;
  updateSettings: (partial: Partial<RoomSettings>) => void;
  updateProvisionalPolicies: (partial: Partial<ProvisionalRulePolicies>) => void;
  sendLobbyQuickMessage: (text: string) => void;
  startMatchFromLobby: () => boolean;

  // Match Board & Word Substitution Actions
  selectTileSlot: (index: number) => void;
  pickReplacementLetter: (letter: string) => void;
  submitModifiedWord: () => { success: boolean; reason?: string };
  commitPendingReward: () => void;
  drawNewInventoryLetter: () => boolean;

  // PROVISIONAL Milestone 1 Court & Challenge Preview Actions (Correction 3)
  triggerChallenge: () => void;
  triggerChallengePreview: () => void;
  closeChallengePreview: () => void;
  simulateProvisionalCourtDecision: (decision: 'accepted' | 'rejected') => void;
  simulateProvisionalCourtOutcome: (decision: 'accepted' | 'rejected') => void;
}

function cloneInitialPlayers(): Player[] {
  return INITIAL_SAMPLE_PLAYERS.map((player) => ({
    ...player,
    inventory: [...player.inventory],
  }));
}

function cloneInitialSettings(): RoomSettings {
  return {
    ...QUICK_PLAY_SETTINGS,
    provisionalPolicies: { ...DEFAULT_PROVISIONAL_POLICIES },
  };
}

export const useGameStore = create<GameStoreState>((set, get) => ({
  phase: 'home',
  theme: 'neon',
  soundEnabled: true,
  playFlowMode: 'quick',
  roomCode: '4829',
  settings: cloneInitialSettings(),
  players: cloneInitialPlayers(),
  activePlayerId: 'p1',
  currentWord: 'حيت',
  selectedSlotIndex: 0,
  pendingLetter: 'خ',
  pendingReward: null,
  wordHistory: INITIAL_WORD_HISTORY.map((entry) => ({ ...entry })),
  lobbyMessages: SAMPLE_LOBBY_MESSAGES.map((msg) => ({ ...msg })),
  remainingTurnSec: QUICK_PLAY_SETTINGS.turnDurationSec,
  challengePreviewModalOpen: false,
  toast: null,

  setPhase: (phase) => {
    playSoundEffect('tap', get().soundEnabled);
    set({ phase });
  },

  setTheme: (theme) => {
    playSoundEffect('tap', get().soundEnabled);
    set({ theme });
  },

  toggleSound: () => {
    const nextSound = !get().soundEnabled;
    set({ soundEnabled: nextSound });
    if (nextSound) {
      playSoundEffect('tap', true);
    }
  },

  showToast: (text, type = 'info') => {
    set({
      toast: {
        id: `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type,
        text,
      },
    });
  },

  dismissToast: () => {
    set({ toast: null });
  },

  startQuickPlay: (overrides) => {
    const { soundEnabled } = get();
    playSoundEffect('submit', soundEnabled);

    const nextSettings: RoomSettings = {
      ...cloneInitialSettings(),
      gameMode: get().settings.gameMode,
      ...overrides,
      provisionalPolicies: {
        ...DEFAULT_PROVISIONAL_POLICIES,
        ...get().settings.provisionalPolicies,
      },
    };

    const isDefault3Letter = nextSettings.wordLength === 3;
    const initialWord = isDefault3Letter
      ? 'حيت'
      : (SEED_WORDS_BY_LENGTH[nextSettings.wordLength]?.[0] ??
        getRandomSeedWord(nextSettings.wordLength));

    const initialHistory: WordHistoryEntry[] = isDefault3Letter
      ? INITIAL_WORD_HISTORY.map((entry) => ({ ...entry }))
      : [
          {
            id: `wh-seed-${Date.now()}`,
            word: initialWord,
            playerId: 'system',
            playerName: 'كلمة البداية',
            changedIndex: -1,
            fromLetter: '',
            toLetter: '',
            points: 0,
            status: 'seed',
          },
        ];

    set({
      playFlowMode: 'quick',
      settings: nextSettings,
      players: cloneInitialPlayers().map(p => ({ ...p, score: nextSettings.startingScore, challengesLeft: nextSettings.challengesPerPlayer })),
      currentWord: initialWord,
      wordHistory: initialHistory,
      selectedSlotIndex: 0,
      pendingLetter: 'خ',
      pendingReward: null,
      remainingTurnSec: nextSettings.turnDurationSec,
      challengePreviewModalOpen: false,
      phase: 'match',
    });
  },

  openCustomPlay: () => {
    playSoundEffect('tap', get().soundEnabled);
    set({
      playFlowMode: 'custom',
      phase: 'create',
    });
  },

  updateSettings: (partial) => {
    const current = get().settings;
    const merged: RoomSettings = {
      ...current,
      ...partial,
      provisionalPolicies: {
        ...current.provisionalPolicies,
        ...(partial.provisionalPolicies ?? {}),
      },
    };

    set({
      settings: merged,
      remainingTurnSec: merged.turnDurationSec,
    });
  },

  updateProvisionalPolicies: (partial) => {
    const current = get().settings;
    set({
      settings: {
        ...current,
        provisionalPolicies: {
          ...current.provisionalPolicies,
          ...partial,
        },
      },
    });
  },

  sendLobbyQuickMessage: (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const { players, activePlayerId, lobbyMessages, soundEnabled } = get();
    playSoundEffect('tap', soundEnabled);
    const sender = players.find((p) => p.id === activePlayerId) ?? players[0];

    const newMsg: LobbyChatMessage = {
      id: `msg-${Date.now()}`,
      playerId: sender?.id ?? 'p1',
      playerName: sender?.name ?? 'سارة',
      avatar: sender?.avatar ?? '👩‍🎨',
      text: trimmed,
      timestamp: 'الآن',
    };

    set({
      lobbyMessages: [...lobbyMessages, newMsg],
    });
  },

  startMatchFromLobby: () => {
    const { settings, soundEnabled, showToast } = get();
    const validation = validateRoomSettings(settings);

    if (!validation.valid) {
      showToast(validation.errors[0] ?? 'إعدادات الغرفة غير صالحة', 'error');
      return false;
    }

    playSoundEffect('submit', soundEnabled);
    const sanitized = validation.sanitized;

    const seedWord =
      sanitized.customSeedWord &&
      Array.from(sanitized.customSeedWord).length === sanitized.wordLength
        ? sanitized.customSeedWord
        : sanitized.wordLength === 3
          ? 'حيت'
          : (SEED_WORDS_BY_LENGTH[sanitized.wordLength]?.[0] ??
            getRandomSeedWord(sanitized.wordLength));

    const history: WordHistoryEntry[] =
      seedWord === 'حيت' && !sanitized.customSeedWord
        ? INITIAL_WORD_HISTORY.map((entry) => ({ ...entry }))
        : [
            {
              id: `wh-seed-${Date.now()}`,
              word: seedWord,
              playerId: 'system',
              playerName: 'كلمة البداية',
              changedIndex: -1,
              fromLetter: '',
              toLetter: '',
              points: 0,
              status: 'seed',
            },
          ];

    const updatedPlayers = cloneInitialPlayers().map((player) => ({
      ...player,
      score: sanitized.startingScore,
      challengesLeft: sanitized.challengesPerPlayer,
    }));

    set({
      settings: sanitized,
      players: updatedPlayers,
      currentWord: seedWord,
      wordHistory: history,
      selectedSlotIndex: 0,
      pendingLetter: updatedPlayers[0]?.inventory[0] ?? 'خ',
      pendingReward: null,
      remainingTurnSec: sanitized.turnDurationSec,
      challengePreviewModalOpen: false,
      phase: 'match',
    });

    return true;
  },

  selectTileSlot: (index) => {
    const { currentWord, soundEnabled } = get();
    const chars = Array.from(currentWord);
    if (index < 0 || index >= chars.length) return;

    playSoundEffect('tile', soundEnabled);
    set({ selectedSlotIndex: index });
  },

  pickReplacementLetter: (letter) => {
    const { selectedSlotIndex, soundEnabled } = get();
    playSoundEffect('tile', soundEnabled);
    set({
      pendingLetter: letter,
      selectedSlotIndex: selectedSlotIndex ?? 0,
    });
  },

  submitModifiedWord: () => {
    const state = get();
    const {
      currentWord,
      selectedSlotIndex,
      pendingLetter,
      settings,
      wordHistory,
      players,
      activePlayerId,
      pendingReward: existingPendingReward,
      soundEnabled,
      showToast,
    } = state;

    if (state.challengePreviewModalOpen) return { success: false, reason: 'أغلق معاينة الاعتراض أولاً' };
    const player = players.find((p) => p.id === activePlayerId);
    if (!pendingLetter || !ARABIC_30_LETTERS.includes(pendingLetter) ||
        (settings.gameMode === 'inventory' && !player?.inventory.includes(pendingLetter))) {
      const reason = 'اختر حرفاً متاحاً من لوحة الحروف أو يدك الحالية';
      showToast(reason, 'warning');
      return { success: false, reason };
    }
    if (selectedSlotIndex === null || !pendingLetter) {
      const reason = 'يرجى اختيار موقع الحرف والحرف البديل أولاً';
      showToast(reason, 'warning');
      return { success: false, reason };
    }

    const orthographyOptions = {
      unifyHamza: settings.unifyHamza,
      flexibleTaMarbuta: settings.flexibleTaMarbuta,
    };

    const candidateWord = buildCandidateWord(currentWord, selectedSlotIndex, pendingLetter);
    const substitutionCheck = validateSingleLetterSubstitution(
      currentWord,
      candidateWord,
      orthographyOptions,
    );

    if (!substitutionCheck.valid) {
      const reason = substitutionCheck.reasonAr ?? 'تعديل الكلمة غير صالح';
      showToast(reason, 'error');
      return { success: false, reason };
    }

    const existingWords = wordHistory
      .filter((entry) => entry.status !== 'rejected_provisional')
      .map((entry) => entry.word);

    if (isWordInHistory(candidateWord, existingWords, orthographyOptions)) {
      const reason = 'هذه الكلمة مستخدمة مسبقاً في السجل وفق قواعد الإملاء الحالية';
      showToast(reason, 'error');
      return { success: false, reason };
    }

    // Step 1: If there was an unchallenged pendingReward from a previous turn, commit its points first
    let workingPlayers = players.map((p) => ({
      ...p,
      inventory: [...p.inventory],
    }));
    let workingHistory = wordHistory.map((h) => ({ ...h }));

    if (existingPendingReward) {
      workingPlayers = workingPlayers.map((p) =>
        p.id === existingPendingReward.playerId
          ? { ...p, score: p.score + existingPendingReward.points }
          : p,
      );
      workingHistory = workingHistory.map((h) =>
        h.status === 'pending' && h.word === existingPendingReward.word
          ? { ...h, status: 'confirmed' }
          : h,
      );
    }

    const activePlayer =
      workingPlayers.find((p) => p.id === activePlayerId) ?? workingPlayers[0];

    // Step 2: Calculate pending reward points (held until challenge window closes)
    const rarityMeta = getLetterRarityMeta(pendingLetter, settings.provisionalPolicies);
    const rewardPoints = settings.gameMode === 'open' ? 10 : rarityMeta.points;
    const usesProvisionalRarity =
      settings.gameMode === 'inventory' && rarityMeta.isProvisional;

    // Step 3: Capture inventory snapshot BEFORE consuming the letter (Correction 2 — PROVISIONAL rollback support)
    const previousInventorySnapshot = [...activePlayer.inventory];

    // Step 4: Replace consumed letter in 'inventory' mode
    let nextPendingLetter: string | null = pendingLetter;
    if (settings.gameMode === 'inventory') {
      const letterIdx = activePlayer.inventory.indexOf(pendingLetter);
      const nextInventory = [...activePlayer.inventory];
      const replacementPool = drawRandomHand(1, nextInventory);
      const replacementCard = replacementPool[0] ?? 'م';

      if (letterIdx !== -1) {
        nextInventory[letterIdx] = replacementCard;
      }

      workingPlayers = workingPlayers.map((p) =>
        p.id === activePlayer.id
          ? {
              ...p,
              inventory: nextInventory,
              wordsPlayedCount: p.wordsPlayedCount + 1,
            }
          : p,
      );
      nextPendingLetter = nextInventory[0] ?? replacementCard;
    } else {
      workingPlayers = workingPlayers.map((p) =>
        p.id === activePlayer.id
          ? {
              ...p,
              wordsPlayedCount: p.wordsPlayedCount + 1,
            }
          : p,
      );
    }

    const prevChars = Array.from(currentWord);
    const oldLetter = prevChars[substitutionCheck.changedIndex] ?? '';

    const newPendingReward: PendingWordReward = {
      playerId: activePlayer.id,
      playerName: activePlayer.name,
      word: candidateWord,
      previousWord: currentWord,
      changedLetterIndex: substitutionCheck.changedIndex,
      oldLetter,
      newLetter: pendingLetter,
      points: rewardPoints,
      previousInventorySnapshot,
      usesProvisionalRarity,
      createdAt: Date.now(),
    };

    const newHistoryEntry: WordHistoryEntry = {
      id: `wh-${Date.now()}`,
      word: candidateWord,
      playerId: activePlayer.id,
      playerName: activePlayer.name,
      changedIndex: substitutionCheck.changedIndex,
      fromLetter: oldLetter,
      toLetter: pendingLetter,
      points: rewardPoints,
      status: 'pending',
      isProvisionalRarity: usesProvisionalRarity,
    };

    playSoundEffect('submit', soundEnabled);

    set({
      players: workingPlayers,
      currentWord: candidateWord,
      pendingReward: newPendingReward,
      wordHistory: [...workingHistory, newHistoryEntry],
      pendingLetter: nextPendingLetter,
      remainingTurnSec: settings.turnDurationSec,
      toast: {
        id: `toast-${Date.now()}`,
        type: usesProvisionalRarity ? 'provisional' : 'success',
        text: usesProvisionalRarity
          ? `تم طرح "${candidateWord}" (+${rewardPoints} نقطة معلقة — ندرة "ى" PROVISIONAL بانتظار إغلاق نافذة الطعن)`
          : `تم طرح "${candidateWord}" (+${rewardPoints} نقطة معلقة بانتظار إغلاق نافذة الطعن)`,
      },
    });

    return { success: true };
  },

  commitPendingReward: () => {
    const { pendingReward, players, wordHistory, soundEnabled } = get();
    if (!pendingReward || get().challengePreviewModalOpen) return;

    playSoundEffect('accept', soundEnabled);

    const updatedPlayers = players.map((p) =>
      p.id === pendingReward.playerId
        ? { ...p, score: p.score + pendingReward.points }
        : p,
    );

    const updatedHistory: WordHistoryEntry[] = wordHistory.map((entry) =>
      entry.status === 'pending' && entry.word === pendingReward.word
        ? { ...entry, status: 'confirmed' }
        : entry,
    );

    set({
      players: updatedPlayers,
      wordHistory: updatedHistory,
      pendingReward: null,
      toast: {
        id: `toast-${Date.now()}`,
        type: 'success',
        text: `تم اعتماد كلمة "${pendingReward.word}" وإضافة +${pendingReward.points} نقطة لرصيد ${pendingReward.playerName}`,
      },
    });
  },

  /**
   * PROVISIONAL (Correction 2 & Correction 3):
   * Simulates the outcome of a court challenge in Milestone 1 without implementing
   * the final multi-screen court flow (Screens 6 & 7 are deferred to Milestone 2).
   */
  simulateProvisionalCourtDecision: (decision) => {
    const { pendingReward, players, settings, wordHistory, soundEnabled } = get();
    if (!pendingReward) {
      set({ challengePreviewModalOpen: false });
      return;
    }

    if (decision === 'accepted') {
      playSoundEffect('accept', soundEnabled);
      const updatedPlayers = players.map((p) =>
        p.id === pendingReward.playerId
          ? { ...p, score: p.score + pendingReward.points }
          : p,
      );
      const updatedHistory: WordHistoryEntry[] = wordHistory.map((entry) =>
        entry.status === 'pending' && entry.word === pendingReward.word
          ? { ...entry, status: 'confirmed' }
          : entry,
      );

      set({
        players: updatedPlayers,
        wordHistory: updatedHistory,
        pendingReward: null,
        challengePreviewModalOpen: false,
        toast: {
          id: `toast-${Date.now()}`,
          type: 'provisional',
          text: `[معاينة PROVISIONAL] قُبلت الكلمة "${pendingReward.word}" وأُضيفت +${pendingReward.points} نقطة مؤكدة`,
        },
      });
      return;
    }

    // decision === 'rejected'
    playSoundEffect('challenge', soundEnabled);
    const rollbackPolicy = settings.provisionalPolicies.rejectedWordInventoryPolicy;

    const updatedPlayers = players.map((p) => {
      if (p.id !== pendingReward.playerId) return p;

      const nextInventory =
        rollbackPolicy === 'restore_previous_hand'
          ? [...pendingReward.previousInventorySnapshot]
          : [...p.inventory];

      return {
        ...p,
        score: Math.max(0, p.score + settings.penaltyPoints),
        inventory: nextInventory,
      };
    });

    const updatedHistory: WordHistoryEntry[] = wordHistory.map((entry) =>
      entry.status === 'pending' && entry.word === pendingReward.word
        ? { ...entry, status: 'rejected_provisional' }
        : entry,
    );

    set({
      players: updatedPlayers,
      currentWord: pendingReward.previousWord,
      pendingLetter: updatedPlayers.find((p) => p.id === get().activePlayerId)?.inventory[0] ?? null,
      pendingReward: null,
      wordHistory: updatedHistory,
      challengePreviewModalOpen: false,
      toast: {
        id: `toast-${Date.now()}`,
        type: 'provisional',
        text:
          rollbackPolicy === 'restore_previous_hand'
            ? `[معاينة PROVISIONAL] رُفضت "${pendingReward.word}" وعادت الكلمة إلى "${pendingReward.previousWord}" مع استرجاع اليد السابقة (${settings.penaltyPoints} نقطة)`
            : `[معاينة PROVISIONAL] رُفضت "${pendingReward.word}" وعادت الكلمة إلى "${pendingReward.previousWord}" مع الإبقاء على اليد الحالية (${settings.penaltyPoints} نقطة)`,
      },
    });
  },

  simulateProvisionalCourtOutcome: (decision) => {
    get().simulateProvisionalCourtDecision(decision);
  },

  drawNewInventoryLetter: () => {
    const { players, activePlayerId, settings, soundEnabled, showToast } = get();
    const activePlayer = players.find((p) => p.id === activePlayerId) ?? players[0];
    if (!activePlayer || settings.gameMode !== 'inventory' || get().challengePreviewModalOpen) return false;

    const costPolicy = settings.provisionalPolicies.drawLetterCostPolicy;
    if (costPolicy === 'require_min_2_points' && activePlayer.score < 2) {
      showToast(
        'لا يمكن سحب حرف جديد: السياسة التجريبية (PROVISIONAL) تتطلب رصيد نقطتين على الأقل',
        'warning',
      );
      return false;
    }

    const newLetters = drawRandomHand(1, activePlayer.inventory);
    const drawnLetter = newLetters[0] ?? 'ك';
    const nextInventory = [...activePlayer.inventory];
    nextInventory[0] = drawnLetter;

    const updatedPlayers = players.map((p) =>
      p.id === activePlayer.id
        ? {
            ...p,
            score: Math.max(0, p.score - 2),
            inventory: nextInventory,
          }
        : p,
    );

    playSoundEffect('tile', soundEnabled);
    set({
      players: updatedPlayers,
      pendingLetter: drawnLetter,
      toast: {
        id: `toast-${Date.now()}`,
        type: 'provisional',
        text: `تم سحب الحرف "${drawnLetter}" مقابل -2 نقطة (سياسة السحب: PROVISIONAL)`,
      },
    });

    return true;
  },

  triggerChallenge: () => {
    const { soundEnabled } = get();
    playSoundEffect('challenge', soundEnabled);
    set({
      challengePreviewModalOpen: true,
      toast: {
        id: `toast-${Date.now()}`,
        type: 'provisional',
        text: 'معاينة أولية (PROVISIONAL): شاشات المحكمة الكاملة مؤجلة للمرحلة الثانية (Milestone 2)',
      },
    });
  },

  triggerChallengePreview: () => {
    get().triggerChallenge();
  },

  closeChallengePreview: () => {
    playSoundEffect('tap', get().soundEnabled);
    set({ challengePreviewModalOpen: false });
  },
}));

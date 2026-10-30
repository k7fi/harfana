import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_PROVISIONAL_POLICIES,
  INITIAL_SAMPLE_PLAYERS,
  INITIAL_WORD_HISTORY,
  QUICK_PLAY_SETTINGS,
  SAMPLE_LOBBY_MESSAGES,
} from '../mocks/sampleRoomData';
import { useGameStore } from '../store/useGameStore';

function resetStoreState() {
  useGameStore.setState({
    phase: 'home',
    theme: 'neon',
    soundEnabled: false,
    playFlowMode: 'quick',
    roomCode: '4829',
    settings: {
      ...QUICK_PLAY_SETTINGS,
      provisionalPolicies: { ...DEFAULT_PROVISIONAL_POLICIES },
    },
    players: INITIAL_SAMPLE_PLAYERS.map((p) => ({
      ...p,
      inventory: [...p.inventory],
    })),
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
  });
}

describe('useGameStore — Pending Word Rewards & Provisional Policies', () => {
  beforeEach(() => {
    resetStoreState();
  });

  it('creates a pendingReward on valid word submission without immediately adding points to confirmed score, then commits on commitPendingReward()', () => {
    const initialSaraScore =
      useGameStore.getState().players.find((p) => p.id === 'p1')?.score ?? 0;
    expect(initialSaraScore).toBe(85);

    // 'حيت' -> 'خيت' at slot 0 with 'خ' (+35 rare points)
    const result = useGameStore.getState().submitModifiedWord();
    expect(result.success).toBe(true);

    const afterSubmitState = useGameStore.getState();
    expect(afterSubmitState.currentWord).toBe('خيت');
    expect(afterSubmitState.pendingReward).not.toBeNull();
    expect(afterSubmitState.pendingReward?.word).toBe('خيت');
    expect(afterSubmitState.pendingReward?.previousWord).toBe('حيت');
    expect(afterSubmitState.pendingReward?.points).toBe(35);

    // Confirmed score must remain unchanged while reward is pending
    const saraWhilePending = afterSubmitState.players.find((p) => p.id === 'p1');
    expect(saraWhilePending?.score).toBe(85);

    // Commit the pending reward
    useGameStore.getState().commitPendingReward();

    const afterCommitState = useGameStore.getState();
    expect(afterCommitState.pendingReward).toBeNull();
    const saraAfterCommit = afterCommitState.players.find((p) => p.id === 'p1');
    expect(saraAfterCommit?.score).toBe(120);
  });

  it('restores previousInventorySnapshot and reverts currentWord when rejectedWordInventoryPolicy is restore_previous_hand', () => {
    useGameStore.getState().updateProvisionalPolicies({
      rejectedWordInventoryPolicy: 'restore_previous_hand',
    });

    const originalInventory = [
      ...(useGameStore.getState().players.find((p) => p.id === 'p1')?.inventory ?? []),
    ];

    const submitRes = useGameStore.getState().submitModifiedWord();
    expect(submitRes.success).toBe(true);
    expect(useGameStore.getState().currentWord).toBe('خيت');
    expect(useGameStore.getState().pendingReward?.previousInventorySnapshot).toEqual(
      originalInventory,
    );

    useGameStore.getState().simulateProvisionalCourtDecision('rejected');

    const afterReject = useGameStore.getState();
    expect(afterReject.currentWord).toBe('حيت');
    expect(afterReject.pendingReward).toBeNull();

    const sara = afterReject.players.find((p) => p.id === 'p1');
    expect(sara?.inventory).toEqual(originalInventory);
    expect(sara?.score).toBe(75); // 85 - 10 penalty
  });

  it('keeps post-consumption hand when rejectedWordInventoryPolicy is keep_consumed_hand while cancelling pendingReward and reverting currentWord', () => {
    useGameStore.getState().updateProvisionalPolicies({
      rejectedWordInventoryPolicy: 'keep_consumed_hand',
    });

    const submitRes = useGameStore.getState().submitModifiedWord();
    expect(submitRes.success).toBe(true);

    const postConsumptionHand = [
      ...(useGameStore.getState().players.find((p) => p.id === 'p1')?.inventory ?? []),
    ];

    useGameStore.getState().simulateProvisionalCourtDecision('rejected');

    const afterReject = useGameStore.getState();
    expect(afterReject.currentWord).toBe('حيت');
    expect(afterReject.pendingReward).toBeNull();

    const sara = afterReject.players.find((p) => p.id === 'p1');
    expect(sara?.inventory).toEqual(postConsumptionHand);
    expect(sara?.score).toBe(75);
  });

  it('supports maxMatchDurationMin: null (unlimited match duration) in updateSettings and startMatchFromLobby', () => {
    useGameStore.getState().updateSettings({ maxMatchDurationMin: null });
    expect(useGameStore.getState().settings.maxMatchDurationMin).toBeNull();

    const started = useGameStore.getState().startMatchFromLobby();
    expect(started).toBe(true);
    expect(useGameStore.getState().settings.maxMatchDurationMin).toBeNull();
    expect(useGameStore.getState().phase).toBe('match');
  });

  it('applies provisional alifMaqsuraRarityPoints configuration in inventory mode when playing ى', () => {
    useGameStore.setState({
      currentWord: 'هدي',
      selectedSlotIndex: 2,
      pendingLetter: 'ى',
    });

    useGameStore.getState().updateProvisionalPolicies({
      alifMaqsuraRarityPoints: 20,
    });

    useGameStore.setState({ players: useGameStore.getState().players.map(p => p.id === 'p1' ? {...p, inventory: ['ى', ...p.inventory.slice(1)]} : p) });
    const result = useGameStore.getState().submitModifiedWord();
    expect(result.success).toBe(true);

    const state = useGameStore.getState();
    expect(state.currentWord).toBe('هدى');
    expect(state.pendingReward).not.toBeNull();
    expect(state.pendingReward?.newLetter).toBe('ى');
    expect(state.pendingReward?.points).toBe(20);
    expect(state.pendingReward?.usesProvisionalRarity).toBe(true);
  });
});

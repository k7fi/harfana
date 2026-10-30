import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';
import { useGameStore } from '../store/useGameStore';
import { INITIAL_SAMPLE_PLAYERS, INITIAL_WORD_HISTORY, QUICK_PLAY_SETTINGS } from '../mocks/sampleRoomData';

describe('Harfana Screens, RTL Layout, Theme Switching & Provisional Policies', () => {
  beforeEach(() => {
    useGameStore.setState({
      phase: 'home',
      theme: 'neon',
      soundEnabled: false,
      playFlowMode: 'quick',
      roomCode: '4829',
      settings: structuredClone(QUICK_PLAY_SETTINGS),
      players: structuredClone(INITIAL_SAMPLE_PLAYERS),
      activePlayerId: 'p1',
      currentWord: 'حيت',
      selectedSlotIndex: 0,
      pendingLetter: 'خ',
      pendingReward: null,
      wordHistory: structuredClone(INITIAL_WORD_HISTORY),
      remainingTurnSec: 15,
      challengePreviewModalOpen: false,
      toast: null,
    });
  });

  it('renders native RTL shell and switches live between Neon, Majlis, and Minimal themes', () => {
    const { container } = render(<App />);
    const shell = container.querySelector('.harfana-viewport-shell');
    expect(shell).not.toBeNull();
    expect(shell?.getAttribute('dir')).toBe('rtl');
    expect(shell?.getAttribute('data-theme')).toBe('neon');

    const majlisBtn = screen.getByRole('button', { name: /المجلس الفاخر/i });
    fireEvent.click(majlisBtn);
    expect(shell?.getAttribute('data-theme')).toBe('majlis');

    const minimalBtn = screen.getByRole('button', { name: /البساطة العصرية/i });
    fireEvent.click(minimalBtn);
    expect(shell?.getAttribute('data-theme')).toBe('minimal');
  });

  it('navigates cleanly across Splash, Home, Play Select, Create Match, Lobby, and Active Match screens', () => {
    render(<App />);

    // Navigate to Splash via top nav button
    fireEvent.click(screen.getByRole('button', { name: /1\. البداية/i }));
    expect(screen.getAllByText(/ادخل المجلس الآن/i).length).toBeGreaterThan(0);

    // Navigate to Play Select
    fireEvent.click(screen.getByRole('button', { name: /3\. اختيار النمط/i }));
    expect(screen.getAllByText(/ابدأ المباراة السريعة فوراً/i).length).toBeGreaterThan(0);

    // Navigate to Create Match
    fireEvent.click(screen.getByRole('button', { name: /4\. إعداد المجلس/i }));
    expect(screen.getAllByText(/وقت مفتوح/i).length).toBeGreaterThan(0);

    // Navigate to Lobby
    fireEvent.click(screen.getByRole('button', { name: /5\. صالة الانتظار/i }));
    expect(screen.getAllByText(/4829/).length).toBeGreaterThan(0);

    // Navigate to Active Match
    fireEvent.click(screen.getByRole('button', { name: /6\. ساحة اللعب/i }));
    expect(screen.getAllByText(/اعتمد الكلمة/i).length).toBeGreaterThan(0);
  });

  it('preserves unlimited match duration (maxMatchDurationMin: null) and labels unresolved policies PROVISIONAL', () => {
    useGameStore.setState({ phase: 'create' });
    render(<App />);

    // Select unlimited match duration (وقت مفتوح)
    const unlimitedBtn = screen.getByRole('button', { name: /وقت مفتوح/i });
    fireEvent.click(unlimitedBtn);
    expect(useGameStore.getState().settings.maxMatchDurationMin).toBeNull();

    // Expand progressive disclosure accordion if needed and verify PROVISIONAL labels exist
    const accordionTriggers = screen.queryAllByRole('button', { name: /إعدادات المجلس المتقدمة/i });
    if (accordionTriggers.length > 0) {
      fireEvent.click(accordionTriggers[0]);
    }
    expect(screen.getAllByText(/PROVISIONAL/i).length).toBeGreaterThan(0);
  });

  it('enforces zero <input type="text"> in Active Match screen and supports all 30 Arabic letters including ة and ى', () => {
    useGameStore.setState({
      phase: 'match',
      settings: {
        ...structuredClone(QUICK_PLAY_SETTINGS),
        gameMode: 'open',
      },
    });
    const { container } = render(<App />);

    const textInputs = container.querySelectorAll('input[type="text"], input:not([type])');
    expect(textInputs.length).toBe(0);

    // Verify both ة and ى are selectable buttons in the 30-letter open keyboard dock
    expect(screen.getAllByText('ة').length).toBeGreaterThan(0);
    expect(screen.getAllByText('ى').length).toBeGreaterThan(0);
  });
});

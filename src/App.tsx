import React, { useEffect } from 'react';
import { ResponsiveShell } from './components/layout/ResponsiveShell';
import { SplashScreen } from './components/screens/01_SplashScreen';
import { HomeScreen } from './components/screens/02_HomeScreen';
import { PlaySelectScreen } from './components/screens/02b_PlaySelectScreen';
import { CreateMatchScreen } from './components/screens/03_CreateMatchScreen';
import { LobbyScreen } from './components/screens/04_LobbyScreen';
import { ActiveMatchScreen } from './components/screens/05_ActiveMatchScreen';
import { useGameStore } from './store/useGameStore';
import { ARABIC_30_LETTERS } from './constants/arabicLetters';

export const App: React.FC = () => {
  const phase = useGameStore((s) => s.phase);
  const theme = useGameStore((s) => s.theme);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const toast = useGameStore((s) => s.toast);

  const setPhase = useGameStore((s) => s.setPhase);
  const setTheme = useGameStore((s) => s.setTheme);
  const toggleSound = useGameStore((s) => s.toggleSound);
  const dismissToast = useGameStore((s) => s.dismissToast);
  const selectTileSlot = useGameStore((s) => s.selectTileSlot);
  const submitModifiedWord = useGameStore((s) => s.submitModifiedWord);
  const triggerChallenge = useGameStore((s) => s.triggerChallenge);

  useEffect(() => {
    if (phase !== 'match') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const state = useGameStore.getState();
      if (state.challengePreviewModalOpen || event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
      const target = event.target instanceof HTMLElement ? event.target : null;
      if (target?.closest('[role="dialog"]')) return;
      if (['Enter', ' '].includes(event.key) && target?.closest('button, a')) return;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (ARABIC_30_LETTERS.includes(event.key)) {
        if (state.settings.gameMode === 'open' || state.players.find(p => p.id === state.activePlayerId)?.inventory.includes(event.key)) {
          event.preventDefault(); state.pickReplacementLetter(event.key);
        }
        return;
      }
      if (['1', '2', '3', '4', '5', '6'].includes(event.key)) {
        const slotIndex = Number(event.key) - 1;
        selectTileSlot(slotIndex);
        return;
      }

      if (event.key === 'Enter') {
        event.preventDefault();
        submitModifiedWord();
        return;
      }

      if (event.key === ' ') {
        event.preventDefault();
        triggerChallenge();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [phase, selectTileSlot, submitModifiedWord, triggerChallenge]);

  const renderActiveScreen = () => {
    switch (phase) {
      case 'splash':
        return <SplashScreen />;
      case 'home':
        return <HomeScreen />;
      case 'play_select':
        return <PlaySelectScreen />;
      case 'create':
        return <CreateMatchScreen />;
      case 'lobby':
        return <LobbyScreen />;
      case 'match':
        return <ActiveMatchScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <ResponsiveShell
      theme={theme}
      onThemeChange={setTheme}
      currentPhase={phase}
      onNavigatePhase={setPhase}
      soundEnabled={soundEnabled}
      onToggleSound={toggleSound}
      toast={toast}
      onDismissToast={dismissToast}
    >
      {renderActiveScreen()}
    </ResponsiveShell>
  );
};

export default App;

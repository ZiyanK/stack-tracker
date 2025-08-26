import React, { useState, useEffect } from 'react';
import { SetupPage } from './components/SetupPage';
import { GamePage } from './components/GamePage';
import { SettlementPage } from './components/SettlementPage';
import { GameSession } from './types';
import { loadGameSession } from './utils/sessionStorage';

type AppState = 'setup' | 'game' | 'settlement';

function App() {
  const [appState, setAppState] = useState<AppState>('setup');
  const [currentSession, setCurrentSession] = useState<GameSession | null>(null);

  useEffect(() => {
    const savedSession = loadGameSession();
    if (savedSession && savedSession.isActive) {
      setCurrentSession(savedSession);
      setAppState('game');
    }
  }, []);

  const handleStartGame = (session: GameSession) => {
    setCurrentSession(session);
    setAppState('game');
  };

  const handleSessionUpdate = (session: GameSession) => {
    setCurrentSession(session);
  };

  const handleFinishGame = () => {
    if (currentSession) {
      const updatedSession = { ...currentSession, isActive: false };
      setCurrentSession(updatedSession);
      setAppState('settlement');
    }
  };

  const handleResetGame = () => {
    setCurrentSession(null);
    setAppState('setup');
  };

  if (appState === 'setup') {
    return <SetupPage onStartGame={handleStartGame} />;
  }

  if (appState === 'game' && currentSession) {
    return (
      <GamePage
        session={currentSession}
        onSessionUpdate={handleSessionUpdate}
        onFinishGame={handleFinishGame}
      />
    );
  }

  if (appState === 'settlement' && currentSession) {
    return (
      <SettlementPage
        session={currentSession}
        onResetGame={handleResetGame}
      />
    );
  }

  return <SetupPage onStartGame={handleStartGame} />;
}

export default App;

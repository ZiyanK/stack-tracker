import { GameSession } from '../types';

const SESSION_STORAGE_KEY = 'poker-session';

export const saveGameSession = (session: GameSession): void => {
  try {
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch (error) {
    console.error('Failed to save game session:', error);
  }
};

export const loadGameSession = (): GameSession | null => {
  try {
    const sessionData = sessionStorage.getItem(SESSION_STORAGE_KEY);
    return sessionData ? JSON.parse(sessionData) : null;
  } catch (error) {
    console.error('Failed to load game session:', error);
    return null;
  }
};

export const clearGameSession = (): void => {
  try {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear game session:', error);
  }
};

export const updateGameSession = (updater: (session: GameSession) => GameSession): void => {
  const currentSession = loadGameSession();
  if (currentSession) {
    const updatedSession = updater(currentSession);
    saveGameSession(updatedSession);
  }
};
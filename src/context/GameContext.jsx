import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const STORAGE_KEY = 'cartographers-vault-progress-v1';
const GameContext = createContext(null);

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedStages: [], stageProgress: {} };
    const parsed = JSON.parse(raw);
    return {
      completedStages: parsed.completedStages || [],
      stageProgress: parsed.stageProgress || {},
    };
  } catch {
    return { completedStages: [], stageProgress: {} };
  }
}

export function GameProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // localStorage unavailable (private mode etc) — progress just won't persist
    }
  }, [progress]);

  const isStageUnlocked = useCallback(
    (stageId) => stageId === 1 || progress.completedStages.includes(stageId - 1),
    [progress.completedStages]
  );

  const isStageCompleted = useCallback(
    (stageId) => progress.completedStages.includes(stageId),
    [progress.completedStages]
  );

  const getPuzzleIndex = useCallback(
    (stageId) => progress.stageProgress[stageId]?.puzzleIndex || 0,
    [progress.stageProgress]
  );

  const setPuzzleIndex = useCallback((stageId, index) => {
    setProgress((prev) => ({
      ...prev,
      stageProgress: {
        ...prev.stageProgress,
        [stageId]: { ...prev.stageProgress[stageId], puzzleIndex: index },
      },
    }));
  }, []);

  const completeStage = useCallback((stageId) => {
    setProgress((prev) => ({
      ...prev,
      completedStages: prev.completedStages.includes(stageId)
        ? prev.completedStages
        : [...prev.completedStages, stageId],
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress({ completedStages: [], stageProgress: {} });
  }, []);

  const value = {
    progress,
    isStageUnlocked,
    isStageCompleted,
    getPuzzleIndex,
    setPuzzleIndex,
    completeStage,
    resetProgress,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}

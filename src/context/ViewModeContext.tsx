import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ViewMode } from '../types/portfolio';

interface ViewModeContextType {
  mode: ViewMode;
  toggleMode: () => void;
  setMode: (mode: ViewMode) => void;
}

const STORAGE_KEY = 'synx.mode';

const ViewModeContext = createContext<ViewModeContextType | undefined>(undefined);

function readInitialMode(): ViewMode {
  if (typeof window === 'undefined') return 'ART';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'ART' || stored === 'SYSTEM') return stored;
  } catch {
    return 'ART';
  }
  return 'ART';
}

export function ViewModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ViewMode>(readInitialMode);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.mode = mode;
    root.classList.toggle('dark-blueprint', mode === 'SYSTEM');
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      return;
    }
  }, [mode]);

  const setMode = useCallback((next: ViewMode) => {
    setModeState(next);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((current) => (current === 'ART' ? 'SYSTEM' : 'ART'));
  }, []);

  const value = useMemo(
    () => ({ mode, toggleMode, setMode }),
    [mode, toggleMode, setMode],
  );

  return <ViewModeContext.Provider value={value}>{children}</ViewModeContext.Provider>;
}

export function useViewMode() {
  const context = useContext(ViewModeContext);
  if (!context) {
    throw new Error('useViewMode must be used within ViewModeProvider');
  }
  return context;
}

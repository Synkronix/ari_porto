import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

type MotionOverride = 'auto' | 'on' | 'off';

interface MotionContextType {
  reduced: boolean;
  systemReduced: boolean;
  override: MotionOverride;
  toggleMotion: () => void;
}

const STORAGE_KEY = 'synx.motion';

const MotionContext = createContext<MotionContextType | undefined>(undefined);

function readOverride(): MotionOverride {
  if (typeof window === 'undefined') return 'auto';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'on' || stored === 'off' || stored === 'auto') return stored;
  } catch {
    return 'auto';
  }
  return 'auto';
}

function readSystemReduced(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [override, setOverride] = useState<MotionOverride>(readOverride);
  const [systemReduced, setSystemReduced] = useState<boolean>(readSystemReduced);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const reduced = override === 'on' ? false : override === 'off' ? true : systemReduced;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('motion-on', override === 'on');
    try {
      if (override === 'auto') window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, override);
    } catch {
      return;
    }
  }, [override]);

  const toggleMotion = useCallback(() => {
    setOverride((current) => {
      const effectiveReduced =
        current === 'on' ? false : current === 'off' ? true : systemReduced;
      return effectiveReduced ? 'on' : 'off';
    });
  }, [systemReduced]);

  const value = useMemo(
    () => ({ reduced, systemReduced, override, toggleMotion }),
    [reduced, systemReduced, override, toggleMotion],
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotionPreference() {
  const context = useContext(MotionContext);
  if (!context) {
    throw new Error('useMotionPreference must be used within MotionProvider');
  }
  return context;
}

export function useReducedMotion() {
  return useMotionPreference().reduced;
}

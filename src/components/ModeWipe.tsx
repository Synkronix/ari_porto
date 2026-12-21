import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../context/MotionContext';
import { useViewMode } from '../context/ViewModeContext';

export function ModeWipe() {
  const { mode } = useViewMode();
  const reduced = useReducedMotion();
  const [prevMode, setPrevMode] = useState(mode);
  const [wipeKey, setWipeKey] = useState(0);

  if (prevMode !== mode) {
    setPrevMode(mode);
    if (!reduced) setWipeKey((value) => value + 1);
  }

  useEffect(() => {
    if (wipeKey === 0) return;
    const timeout = window.setTimeout(() => setWipeKey(0), 780);
    return () => window.clearTimeout(timeout);
  }, [wipeKey]);

  return (
    <AnimatePresence>
      {wipeKey > 0 && (
        <motion.div
          key={wipeKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[85] overflow-hidden"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-14deg] bg-gradient-to-r from-transparent via-hydro/35 to-transparent"
            initial={{ x: '0%' }}
            animate={{ x: '320%' }}
            transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="absolute inset-0 bg-accent/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: 0.55, times: [0, 0.35, 1], ease: 'easeOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

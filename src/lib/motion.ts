import type { Transition } from 'framer-motion';

export const SPRING_CONFIG = { stiffness: 260, damping: 20, mass: 0.8 } as const;

export const SPRING: Transition = { type: 'spring', ...SPRING_CONFIG };

export const SPRING_SOFT_CONFIG = { stiffness: 200, damping: 22, mass: 0.9 } as const;

export const SPRING_SOFT: Transition = { type: 'spring', ...SPRING_SOFT_CONFIG };

export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

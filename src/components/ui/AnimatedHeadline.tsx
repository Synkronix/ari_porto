import { motion, type Variants } from 'framer-motion';
import { useReducedMotion } from '../../context/MotionContext';
import { cn } from '../../lib/cn';
import { SPRING } from '../../lib/motion';
import type { HeadlineSegment } from '../../types/portfolio';

interface AnimatedHeadlineProps {
  segments: HeadlineSegment[];
  as?: 'h1' | 'h2';
  id?: string;
  mode?: 'mount' | 'view';
  delay?: number;
  className?: string;
}

const accentClasses: Record<NonNullable<HeadlineSegment['accent']>, string> = {
  accent: 'text-accent',
  hydro: 'text-hydro',
};

export function AnimatedHeadline({
  segments,
  as = 'h2',
  id,
  mode = 'view',
  delay = 0,
  className,
}: AnimatedHeadlineProps) {
  const reduced = useReducedMotion();

  const words = segments.flatMap((segment) =>
    segment.text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((text) => ({ text, accent: segment.accent })),
  );

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduced ? 0 : 0.045, delayChildren: delay },
    },
  };

  const word: Variants = {
    hidden: reduced ? { opacity: 0 } : { y: '112%', rotate: 4, opacity: 0 },
    visible: {
      y: '0%',
      rotate: 0,
      opacity: 1,
      transition: reduced ? { duration: 0.15 } : SPRING,
    },
  };

  const content = words.map((entry, index) => (
    <span key={`${entry.text}-${index}`}>
      <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
        <motion.span
          variants={word}
          className={cn(
            'inline-block will-change-transform',
            entry.accent ? accentClasses[entry.accent] : undefined,
          )}
        >
          {entry.text}
        </motion.span>
      </span>
      {index < words.length - 1 ? ' ' : null}
    </span>
  ));

  const motionProps = {
    id,
    variants: container,
    initial: 'hidden' as const,
    animate: mode === 'mount' ? ('visible' as const) : undefined,
    whileInView: mode === 'view' ? ('visible' as const) : undefined,
    viewport: mode === 'view' ? { once: true, amount: 0.4 } : undefined,
    className,
  };

  if (as === 'h1') {
    return <motion.h1 {...motionProps}>{content}</motion.h1>;
  }

  return <motion.h2 {...motionProps}>{content}</motion.h2>;
}

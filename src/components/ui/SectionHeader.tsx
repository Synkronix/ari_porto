import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../context/MotionContext';
import { cn } from '../../lib/cn';
import { SPRING } from '../../lib/motion';
import { AnimatedHeadline } from './AnimatedHeadline';

interface SectionHeaderProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export function SectionHeader({ id, eyebrow, title, description, children, className }: SectionHeaderProps) {
  const reduced = useReducedMotion();

  return (
    <div className={cn('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', className)}>
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={reduced ? { duration: 0.15 } : SPRING}
        className="max-w-2xl"
      >
        <div className="mb-3 flex items-center gap-3">
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={reduced ? { duration: 0.01 } : SPRING}
            className="block h-px w-6 origin-left bg-accent"
          />
          <span className="text-mono-label text-accent">{eyebrow}</span>
        </div>
        <AnimatedHeadline
          id={id}
          as="h2"
          mode="view"
          segments={[{ text: title }]}
          className="text-display-lg text-ink"
        />
        {description && (
          <motion.p
            initial={{ opacity: 0, y: reduced ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...(reduced ? { duration: 0.15 } : SPRING), delay: reduced ? 0 : 0.12 }}
            className="mt-3 max-w-xl text-sm leading-relaxed text-ink-2"
          >
            {description}
          </motion.p>
        )}
      </motion.div>
      {children && <div className="flex shrink-0 flex-wrap items-center gap-3">{children}</div>}
    </div>
  );
}

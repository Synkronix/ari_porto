import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/cn';
import { SPRING } from '../../lib/motion';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md';

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  disabled?: boolean;
} & Omit<HTMLMotionProps<'button'>, 'children' | 'className'>;

const base =
  'inline-flex items-center justify-center gap-2 rounded-sm border font-medium transition-colors duration-150 ease-standard disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'border-transparent bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'border-line bg-surface text-ink hover:border-accent hover:text-accent',
  ghost: 'border-transparent bg-transparent text-ink-2 hover:text-accent',
};

const sizes: Record<Size, string> = {
  sm: 'min-h-10 px-3 text-xs',
  md: 'min-h-11 px-4 text-sm',
};

export function Button({
  variant = 'secondary',
  size = 'md',
  children,
  href,
  target,
  rel,
  className,
  disabled,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const anchorProps = rest as unknown as HTMLMotionProps<'a'>;
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={SPRING}
        {...anchorProps}
      >
        {children}
      </motion.a>
    );
  }

  const buttonProps = rest as unknown as HTMLMotionProps<'button'>;

  return (
    <motion.button
      type="button"
      disabled={disabled}
      className={classes}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={SPRING}
      {...buttonProps}
    >
      {children}
    </motion.button>
  );
}

import { cn } from '../../lib/cn';

interface TechTagProps {
  children: string;
  className?: string;
}

export function TechTag({ children, className }: TechTagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-xs border border-line-tint bg-tint px-2 py-1 font-mono text-[11px] uppercase tracking-wide text-ink',
        className,
      )}
    >
      {children}
    </span>
  );
}

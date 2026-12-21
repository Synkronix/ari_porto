import { cn } from '../../lib/cn';

interface StatusDotProps {
  label: string;
  className?: string;
}

export function StatusDot({ label, className }: StatusDotProps) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-mono-label text-ink-muted', className)}>
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="status-pulse absolute inline-flex h-full w-full rounded-pill bg-signal opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-pill bg-signal" />
      </span>
      <span>{label}</span>
    </span>
  );
}

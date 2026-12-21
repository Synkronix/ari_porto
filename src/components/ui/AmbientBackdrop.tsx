import { cn } from '../../lib/cn';
import { GraphBackdrop } from './GraphBackdrop';

interface AmbientBackdropProps {
  className?: string;
  variant?: 'hero' | 'studio';
}

export function AmbientBackdrop({ className, variant = 'hero' }: AmbientBackdropProps) {
  const isHero = variant === 'hero';

  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <div
        className={cn(
          'orb-float absolute rounded-full blur-3xl',
          isHero ? '-left-24 top-4 h-72 w-72 bg-hydro/20' : '-right-20 top-8 h-80 w-80 bg-spark/15',
        )}
        style={{ animationDuration: '13s' }}
      />
      <div
        className={cn(
          'orb-float absolute rounded-full blur-3xl',
          isHero ? 'right-[-10%] top-[30%] h-64 w-64 bg-spark/15' : 'left-[-8%] top-[42%] h-72 w-72 bg-hydro/15',
        )}
        style={{ animationDuration: '17s', animationDelay: '-4s' }}
      />
      <div
        className={cn(
          'orb-float absolute rounded-full blur-3xl',
          isHero ? 'bottom-[-12%] left-[28%] h-72 w-72 bg-warm/15' : 'bottom-[-10%] right-[22%] h-72 w-72 bg-warm/15',
        )}
        style={{ animationDuration: '15s', animationDelay: '-8s' }}
      />

      <GraphBackdrop className="absolute inset-0 opacity-70" />
    </div>
  );
}

import { cn } from '../../lib/cn';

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

      <svg
        className="absolute inset-0 h-full w-full text-accent/25"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="currentColor"
      >
        <g className="draft-spin">
          <path d="M118 122 H146 M132 108 V136" strokeWidth="1.2" />
          <circle cx="132" cy="122" r="22" strokeWidth="1" strokeDasharray="3 6" />
        </g>
        <g className="draft-spin-rev">
          <path d="M1086 660 H1114 M1100 646 V674" strokeWidth="1.2" />
          <circle cx="1100" cy="660" r="28" strokeWidth="1" strokeDasharray="3 6" />
        </g>
        <g className="draft-spin-rev">
          <path d="M1020 164 H1052 M1036 148 V180" strokeWidth="1.2" />
          <path d="M992 196 L1012 176" strokeWidth="1" />
          <circle cx="1036" cy="164" r="14" strokeWidth="1" />
        </g>
        <g opacity="0.7">
          <path d="M60 420 H260 M60 408 V432 M260 408 V432" strokeWidth="1" />
          <path d="M940 540 H1140 M940 528 V552 M1140 528 V552" strokeWidth="1" />
          <path d="M620 740 V792 M608 792 H632" strokeWidth="1" />
          <path d="M420 64 H520 M420 56 V72 M520 56 V72" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}

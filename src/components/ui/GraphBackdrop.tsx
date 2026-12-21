import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '../../lib/cn';

interface GraphBackdropProps {
  className?: string;
  tone?: 'light' | 'dark';
}

const NODES = [
  { x: 120, y: 130 },
  { x: 320, y: 80 },
  { x: 520, y: 170 },
  { x: 720, y: 110 },
  { x: 930, y: 230 },
  { x: 1080, y: 120 },
  { x: 260, y: 360 },
  { x: 540, y: 380 },
  { x: 800, y: 420 },
  { x: 1040, y: 470 },
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [0, 6],
  [1, 6],
  [2, 7],
  [3, 8],
  [4, 9],
  [6, 7],
  [7, 8],
  [8, 9],
  [2, 8],
];

const DIAMONDS = [
  { x: 430, y: 250, size: 7 },
  { x: 880, y: 320, size: 8 },
];

export function GraphBackdrop({ className, tone = 'light' }: GraphBackdropProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.01 });
  const colorClass = tone === 'dark' ? 'text-[#38BDF8]' : 'text-accent';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        !inView && 'graph-paused',
        className,
      )}
    >
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className={cn('absolute inset-0 h-full w-full', colorClass)}
      >
        <g className="graph-drift opacity-[0.3]">
          {EDGES.map(([from, to], index) => {
            const a = NODES[from];
            const b = NODES[to];
            const midX = (a.x + b.x) / 2;
            const midY = (a.y + b.y) / 2 + (index % 2 === 0 ? -16 : 16);
            const d = `M${a.x} ${a.y} Q${midX} ${midY} ${b.x} ${b.y}`;
            return (
              <path
                key={`${from}-${to}`}
                d={d}
                stroke="currentColor"
                strokeWidth="1.2"
                className="graph-flow"
                style={{ animationDelay: `${(index % 6) * -0.75}s` }}
              />
            );
          })}

          {NODES.map((node, index) => (
            <g key={`${node.x}-${node.y}`}>
              <circle
                className="node-pulse"
                cx={node.x}
                cy={node.y}
                r="10"
                stroke="currentColor"
                strokeWidth="0.8"
                style={{
                  animationDelay: `${(index % 5) * 0.45}s`,
                  animationDuration: `${3 + (index % 3) * 0.7}s`,
                }}
              />
              <circle cx={node.x} cy={node.y} r="3.2" fill="currentColor" />
            </g>
          ))}

          {DIAMONDS.map((diamond, index) => (
            <rect
              key={`${diamond.x}-${diamond.y}`}
              x={diamond.x - diamond.size / 2}
              y={diamond.y - diamond.size / 2}
              width={diamond.size}
              height={diamond.size}
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.7"
              transform={`rotate(45 ${diamond.x} ${diamond.y})`}
              style={{
                animation: `spinSlow ${28 + index * 8}s linear infinite`,
                transformOrigin: `${diamond.x}px ${diamond.y}px`,
              }}
            />
          ))}
        </g>

        <g className="graph-drift-rev opacity-[0.14]" stroke="currentColor" strokeWidth="1">
          <path d="M40 640 C220 520 330 690 520 560 C700 440 840 600 1010 470 C1090 410 1160 430 1200 380" />
          <path d="M40 80 C200 190 360 40 540 160 C740 290 900 120 1160 230" strokeDasharray="2 8" />
          <g className="draft-spin">
            <path d="M1058 86 H1082 M1070 74 V98" />
            <circle cx="1070" cy="86" r="16" strokeDasharray="3 5" />
          </g>
          <g className="draft-spin-rev">
            <path d="M152 560 H176 M164 548 V572" />
            <circle cx="164" cy="560" r="18" strokeDasharray="3 5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

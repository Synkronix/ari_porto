import { cn } from '../../lib/cn';

interface GraphBackdropProps {
  className?: string;
  tone?: 'light' | 'dark';
}

const NODES = [
  { x: 90, y: 120 },
  { x: 250, y: 70 },
  { x: 390, y: 190 },
  { x: 540, y: 120 },
  { x: 660, y: 260 },
  { x: 820, y: 150 },
  { x: 980, y: 250 },
  { x: 1100, y: 120 },
  { x: 180, y: 330 },
  { x: 430, y: 390 },
  { x: 720, y: 450 },
  { x: 940, y: 400 },
  { x: 1110, y: 520 },
  { x: 300, y: 580 },
  { x: 590, y: 610 },
  { x: 850, y: 620 },
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [0, 8],
  [2, 9],
  [4, 10],
  [6, 11],
  [7, 12],
  [8, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [8, 13],
  [9, 14],
  [10, 15],
  [13, 14],
  [14, 15],
  [1, 9],
  [5, 11],
];

const DIAMONDS = [
  { x: 330, y: 130, size: 7 },
  { x: 700, y: 180, size: 6 },
  { x: 1040, y: 340, size: 8 },
  { x: 520, y: 470, size: 6 },
];

const PACKETS: { path: string; dur: number; delay: number }[] = [
  { path: 'M90 120 L250 70 L390 190 L540 120 L660 260', dur: 7, delay: 0 },
  { path: 'M180 330 L430 390 L720 450 L940 400 L1110 520', dur: 9, delay: -2.5 },
  { path: 'M300 580 L590 610 L850 620', dur: 6, delay: -4 },
];

export function GraphBackdrop({ className, tone = 'light' }: GraphBackdropProps) {
  const colorClass = tone === 'dark' ? 'text-[#38BDF8]' : 'text-accent';

  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className={cn('absolute inset-0 h-full w-full', colorClass)}
      >
        <g className="graph-drift opacity-[0.28]">
          {EDGES.map(([from, to], index) => {
            const a = NODES[from];
            const b = NODES[to];
            const midX = (a.x + b.x) / 2;
            const midY = (a.y + b.y) / 2 + (index % 2 === 0 ? -18 : 18);
            const d = `M${a.x} ${a.y} Q${midX} ${midY} ${b.x} ${b.y}`;
            return (
              <g key={`${from}-${to}`}>
                <path d={d} stroke="currentColor" strokeWidth="1" opacity="0.45" />
                <path
                  d={d}
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="graph-flow"
                  style={{ animationDelay: `${(index % 6) * -0.75}s` }}
                />
              </g>
            );
          })}

          {NODES.map((node, index) => (
            <g key={`${node.x}-${node.y}`}>
              <circle
                className="node-pulse"
                cx={node.x}
                cy={node.y}
                r="11"
                stroke="currentColor"
                strokeWidth="0.8"
                style={{
                  animationDelay: `${(index % 5) * 0.45}s`,
                  animationDuration: `${3 + (index % 3) * 0.7}s`,
                }}
              />
              <circle cx={node.x} cy={node.y} r="3.4" fill="currentColor" />
              <circle cx={node.x} cy={node.y} r="8" stroke="currentColor" strokeWidth="0.7" opacity="0.5" />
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
                animation: `spinSlow ${26 + index * 6}s linear infinite`,
                transformOrigin: `${diamond.x}px ${diamond.y}px`,
              }}
            />
          ))}

          {PACKETS.map((packet, index) => (
            <circle key={index} r="3" fill="currentColor" opacity="0.9">
              <animateMotion
                dur={`${packet.dur}s`}
                begin={`${packet.delay}s`}
                repeatCount="indefinite"
                path={packet.path}
              />
            </circle>
          ))}
        </g>

        <g className="graph-drift-rev opacity-[0.14]" stroke="currentColor" strokeWidth="1">
          <path d="M40 640 C220 520 330 690 520 560 C700 440 840 600 1010 470 C1090 410 1160 430 1200 380" />
          <path d="M40 80 C200 190 360 40 540 160 C740 290 900 120 1160 230" strokeDasharray="2 8" />
          <path d="M160 40 V660 M460 40 V660 M820 40 V660 M1080 40 V660" strokeDasharray="1 14" opacity="0.5" />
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

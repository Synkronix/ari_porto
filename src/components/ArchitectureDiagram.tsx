import { motion } from 'framer-motion';
import { useReducedMotion } from '../context/MotionContext';
import type { ArchitectureNode } from '../types/portfolio';

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  id: string;
  label: string;
}

const NODE_W = 120;
const NODE_H = 40;

function buildEdge(a: ArchitectureNode, b: ArchitectureNode) {
  const centerX = NODE_W / 2;
  const centerY = NODE_H / 2;

  if (a.y === b.y) {
    const sx = b.x > a.x ? a.x + NODE_W : a.x;
    const tx = b.x > a.x ? b.x : b.x + NODE_W;
    return `M ${sx} ${a.y + centerY} H ${tx}`;
  }

  if (a.x === b.x) {
    const sy = b.y > a.y ? a.y + NODE_H : a.y;
    const ty = b.y > a.y ? b.y : b.y + NODE_H;
    return `M ${a.x + centerX} ${sy} V ${ty}`;
  }

  if (b.y > a.y) {
    const midY = a.y + NODE_H + (b.y - (a.y + NODE_H)) / 2;
    return `M ${a.x + centerX} ${a.y + NODE_H} V ${midY} H ${b.x + centerX} V ${b.y}`;
  }

  const midY = b.y + NODE_H + (a.y - (b.y + NODE_H)) / 2;
  return `M ${a.x + centerX} ${a.y} V ${midY} H ${b.x + centerX} V ${b.y + NODE_H}`;
}

export function ArchitectureDiagram({ nodes, id, label }: ArchitectureDiagramProps) {
  const reduced = useReducedMotion();

  if (!nodes.length) {
    return (
      <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#60A5FA]">
        [ARCHITECTURE DIAGRAM]
      </div>
    );
  }

  const edges = nodes.slice(1).map((node, index) => ({
    key: `${nodes[index].id}-${node.id}`,
    d: buildEdge(nodes[index], node),
    index,
  }));

  return (
    <svg
      viewBox="0 0 600 300"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full"
    >
      <defs>
        <pattern id={`grid-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#38BDF8" strokeWidth="1" opacity="0.08" />
        </pattern>
        <marker
          id={`arrow-${id}`}
          markerWidth="10"
          markerHeight="8"
          refX="8"
          refY="4"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M0 0 L10 4 L0 8 Z" fill="#38BDF8" />
        </marker>
      </defs>

      <rect width="600" height="300" fill="#0B1120" />
      <rect width="600" height="300" fill={`url(#grid-${id})`} />

      {edges.map((edge) => (
        <g key={edge.key}>
          <motion.path
            d={edge.d}
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeOpacity="0.35"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reduced ? 0.01 : 0.6,
              delay: reduced ? 0 : edge.index * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
          <motion.path
            d={edge.d}
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            markerEnd={`url(#arrow-${id})`}
            className="flow-line"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reduced ? 0.01 : 0.2,
              delay: reduced ? 0 : 0.3 + edge.index * 0.08,
            }}
          />
        </g>
      ))}

      {nodes.map((node, index) => (
        <motion.g
          key={node.id}
          initial={{ opacity: 0, y: reduced ? 0 : 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: reduced ? 0.01 : 0.32,
            delay: reduced ? 0 : index * 0.07,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <circle
            className="node-pulse"
            cx={node.x + 14}
            cy={node.y + 20}
            r="5"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1"
          />
          <rect
            x={node.x}
            y={node.y}
            width={NODE_W}
            height={NODE_H}
            rx="4"
            fill="#0B1120"
            stroke="#1E3A8A"
            strokeWidth="1.5"
          />
          <circle cx={node.x + 14} cy={node.y + 20} r="2.5" fill="#38BDF8" />
          <text
            x={node.x + NODE_W / 2 + 8}
            y={node.y + 24}
            textAnchor="middle"
            fill="#38BDF8"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="9.5"
            fontWeight="500"
          >
            {node.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

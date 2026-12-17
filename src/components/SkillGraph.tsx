import { useState } from 'react';

interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  group: 'ai' | 'web' | 'core';
  filter?: 'AI & ML' | 'Full-Stack' | 'Research';
}

const NODES: GraphNode[] = [
  { id: 'adeeb', label: 'ADEEB', x: 50, y: 50, group: 'core' },
  { id: 'pytorch', label: 'PyTorch', x: 22, y: 24, group: 'ai', filter: 'AI & ML' },
  { id: 'gnn', label: 'GNN / Graphs', x: 16, y: 56, group: 'ai', filter: 'Research' },
  { id: 'faiss', label: 'FAISS & RAG', x: 28, y: 80, group: 'ai', filter: 'AI & ML' },
  { id: 'react', label: 'React 19', x: 78, y: 24, group: 'web', filter: 'Full-Stack' },
  { id: 'fastapi', label: 'FastAPI', x: 84, y: 54, group: 'web', filter: 'Full-Stack' },
  { id: 'postgres', label: 'PostgreSQL', x: 72, y: 80, group: 'web', filter: 'Full-Stack' },
  { id: 'ts', label: 'TypeScript', x: 52, y: 16, group: 'web', filter: 'Full-Stack' },
];

const EDGES: Array<[string, string]> = [
  ['adeeb', 'pytorch'],
  ['adeeb', 'gnn'],
  ['adeeb', 'faiss'],
  ['adeeb', 'react'],
  ['adeeb', 'fastapi'],
  ['adeeb', 'postgres'],
  ['adeeb', 'ts'],
  ['pytorch', 'gnn'],
  ['pytorch', 'faiss'],
  ['faiss', 'fastapi'],
  ['react', 'ts'],
  ['react', 'fastapi'],
  ['fastapi', 'postgres'],
];

interface SkillGraphProps {
  onSelectFilter: (filter: 'AI & ML' | 'Full-Stack' | 'Research') => void;
}

export function SkillGraph({ onSelectFilter }: SkillGraphProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  const nodeMap = Object.fromEntries(NODES.map((n) => [n.id, n]));

  const isEdgeActive = (a: string, b: string) =>
    hovered !== null && (a === hovered || b === hovered);

  return (
    <div className="studio-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between h-full min-h-[260px]">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber-400">
          Interactive Skill Graph
        </span>
        <span className="font-mono text-[10px] text-zinc-500">
          Click a node to inspect projects
        </span>
      </div>

      <div className="relative flex-1 w-full min-h-[200px]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full overflow-visible"
        >
          {EDGES.map(([from, to]) => {
            const a = nodeMap[from];
            const b = nodeMap[to];
            const active = isEdgeActive(from, to);
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={active ? '#FBBF24' : 'rgba(255,255,255,0.1)'}
                strokeWidth={active ? 0.65 : 0.35}
                className="transition-all duration-200"
              />
            );
          })}
        </svg>

        {NODES.map((node) => {
          const isCenter = node.group === 'core';
          const isHovered = hovered === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => {
                if (node.filter) onSelectFilter(node.filter);
              }}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1 rounded-md font-mono text-[10px] sm:text-[11px] transition-all duration-200 whitespace-nowrap ${
                node.filter ? 'cursor-pointer' : 'cursor-default'
              } ${
                isCenter
                  ? 'bg-amber-400 text-zinc-950 font-bold shadow-lg shadow-amber-500/20'
                  : isHovered
                    ? 'bg-zinc-800 text-amber-300 border border-amber-400/60 scale-105'
                    : 'bg-zinc-900/90 text-zinc-300 border border-white/10 hover:border-amber-400/40'
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

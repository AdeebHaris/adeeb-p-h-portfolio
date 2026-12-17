import { useEffect } from 'react';
import { ArrowUpRight, Github, Globe, Info, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const ARCHITECTURE_FLOWS: Record<string, string[]> = {
  nyayapredict: [
    'Legal Query → Nomic-Embed-Text-v1.5',
    'FAISS Vector Index (56,106 Precedents)',
    'Top-K Case Retrieval → Groq LLM',
    'Async SSE Stream → React 19 Brief UI',
  ],
  cravekart: [
    'React 19 + Redux Toolkit + Google Maps',
    'Auth0 & JWT Authenticated API Gateway',
    'Express 5 + PostgreSQL + Groq Llama 3.3',
    'Server-Sent Events (SSE) Live Order Tracking',
  ],
  libris: [
    'Angular 22 Workspace + Built-in PDF Reader',
    'FastAPI REST Service + Session Analytics',
    'PostgreSQL Library & Progress Persistence',
    'AI Literary Companion & Summary Assistant',
  ],
  'cm-kerala-grievance': [
    'Citizen Submission Portal (React + TS)',
    'Express REST API + Department Routing',
    'Status Tracking & Admin Analytics Dashboard',
    'Dual Deployment (Vercel Frontend + Render API)',
  ],
  'botnet-dga': [
    'Labeled + Unlabeled Domain Traffic',
    'Hybrid Character + Token Embeddings',
    'Transformer Encoder + CNN Feature Extractor',
    'Semi-Supervised Classifier (92.1% Acc)',
  ],
  'gnn-mds-nitc': [
    'Chordal Graph → Topological Feature Extraction',
    'Clustering, Clique Count, Triangle Density, 2-Hop',
    'PyTorch Message-Passing GCN Layers',
    'NP-Hard Minimum Dominating Set Approx (87.17%)',
  ],
  'plant-disease-agentic': [
    'Leaf Image + Multilingual Farmer Query',
    'Agentic Multimodal Vision & Reasoning Pipeline',
    'Explainable AI (XAI) Visual Attribution',
    'Edge-Optimized Advisory Output',
  ],
  'face-sketch-siamese': [
    'Forensic Hand-Drawn Sketch + Mugshot Pair',
    'Twin Weight-Shared CNN Feature Encoders',
    'Contrastive / Metric Distance Embedding Space',
    'Ranked Cross-Modal Suspect Match',
  ],
};

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const flow = ARCHITECTURE_FLOWS[project.id] ?? [];

  return (
    <div
      className="fixed inset-0 z-[90] bg-black/65 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-lg bg-zinc-950 border-l border-white/15 h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                {project.categories.join(' / ')}
              </p>
              <h3 className="text-2xl font-bold text-white mt-1">{project.title}</h3>
              <p className="text-xs text-zinc-400 mt-0.5">{project.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 cursor-pointer"
              aria-label="Close project dossier"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {project.highlight && (
            <div className="font-mono text-xs text-amber-300 border-l-2 border-amber-400 pl-3 py-0.5">
              Key Benchmark: {project.highlight}
            </div>
          )}

          <div className="space-y-2">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Overview
            </h4>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {project.statusNote && (
            <div className="flex items-start gap-2.5 text-xs font-mono text-zinc-400 bg-white/[0.03] border border-white/10 rounded-lg p-3.5">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{project.statusNote}</span>
            </div>
          )}

          {flow.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                System Pipeline
              </h4>
              <div className="space-y-2">
                {flow.map((step, index) => (
                  <div
                    key={step}
                    className="flex items-center gap-3 p-3 rounded-lg bg-zinc-900/80 border border-white/10 text-xs font-mono text-zinc-200"
                  >
                    <span className="text-amber-400 font-semibold">
                      0{index + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Stack &amp; Tooling
            </h4>
            <p className="font-mono text-xs text-zinc-300 leading-relaxed">
              {project.tech.join(' · ')}
            </p>
          </div>
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div className="pt-6 mt-8 border-t border-white/10 flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-xs font-semibold text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                View Source
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-xs font-semibold text-zinc-950 transition-colors"
              >
                <Globe className="w-4 h-4" />
                Open Live App
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

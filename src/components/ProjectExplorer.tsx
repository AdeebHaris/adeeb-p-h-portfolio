import { useState } from 'react';
import { ArrowUpRight, Github, Globe, Info, Layers } from 'lucide-react';
import {
  MORE_GITHUB_PROJECTS,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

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

interface ProjectExplorerProps {
  initialFilter?: 'All' | ProjectCategory;
}

export function ProjectExplorer({ initialFilter = 'All' }: ProjectExplorerProps) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>(initialFilter);
  const filtered =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  const [selected, setSelected] = useState<ProjectItem>(filtered[0] ?? PROJECTS[0]);

  const activeProject =
    filtered.find((p) => p.id === selected.id) ?? filtered[0] ?? PROJECTS[0];
  const flow = ARCHITECTURE_FLOWS[activeProject.id] ?? [];

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400">
            Interactive Project Workbench
          </p>
          <h2 className="text-2xl font-bold text-white mt-0.5">
            Select a System to Inspect
          </h2>
        </div>

        <div className="flex items-center gap-5">
          {(['All', 'AI & ML', 'Full-Stack', 'Research'] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`pb-1 text-xs font-mono uppercase tracking-wider cursor-pointer border-b-2 transition-colors ${
                  active
                    ? 'border-amber-400 text-amber-300 font-semibold'
                    : 'border-transparent text-zinc-500 hover:text-zinc-200'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Split View */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Left List */}
        <div className="lg:col-span-5 space-y-2">
          {filtered.map((project, idx) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelected(project)}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-zinc-900/95 border-amber-400/60 shadow-lg shadow-black/40'
                    : 'bg-zinc-950/60 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-zinc-500 mb-1">
                  <span>0{idx + 1} // {project.categories.join(' · ')}</span>
                  {project.liveUrl && (
                    <span className="text-emerald-400">● LIVE</span>
                  )}
                </div>
                <div
                  className={`text-sm font-bold ${
                    isSelected ? 'text-amber-300' : 'text-white'
                  }`}
                >
                  {project.title}
                </div>
                <div className="text-xs text-zinc-400 mt-0.5 line-clamp-1">
                  {project.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detail Inspector */}
        <div className="lg:col-span-7 studio-card rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-white/10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                {activeProject.categories.join(' / ')}
              </p>
              <h3 className="text-2xl font-bold text-white mt-1">
                {activeProject.title}
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                {activeProject.subtitle}
              </p>
            </div>
            {activeProject.highlight && (
              <span className="font-mono text-xs text-amber-300 border-l-2 border-amber-400 pl-2.5 py-0.5">
                {activeProject.highlight}
              </span>
            )}
          </div>

          <p className="text-sm text-zinc-300 leading-relaxed">
            {activeProject.description}
          </p>

          {activeProject.statusNote && (
            <div className="flex items-start gap-2.5 text-xs font-mono text-zinc-400 bg-white/[0.03] border border-white/10 rounded-lg p-3">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{activeProject.statusNote}</span>
            </div>
          )}

          {flow.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                Architecture Flow
              </h4>
              <div className="grid sm:grid-cols-2 gap-2">
                {flow.map((step, i) => (
                  <div
                    key={step}
                    className="p-3 rounded-lg bg-zinc-900/80 border border-white/10 text-xs font-mono text-zinc-200 flex items-start gap-2.5"
                  >
                    <span className="text-amber-400 font-semibold">0{i + 1}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-mono text-[11px] text-zinc-400">
              {activeProject.tech.join(' · ')}
            </p>
            <div className="flex items-center gap-4 shrink-0">
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 hover:text-amber-300"
                >
                  <Github className="w-3.5 h-3.5" />
                  Source
                </a>
              )}
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:underline"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Live Demo
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Compact Other GitHub Repos */}
      <div className="pt-4 border-t border-white/10">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs text-zinc-400">
            More Open-Source Repositories
          </span>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-amber-300 hover:underline"
          >
            github.com/AdeebHaris (22+)
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {MORE_GITHUB_PROJECTS.map((repo) => (
            <div
              key={repo.name}
              className="studio-card rounded-xl p-3.5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-white">{repo.name}</span>
                <div className="flex items-center gap-2">
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-amber-400 hover:text-amber-300"
                    >
                      <Globe className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-zinc-400 hover:text-white"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">{repo.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

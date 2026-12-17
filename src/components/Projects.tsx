import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowUpRight, Github, Globe, Info } from 'lucide-react';
import {
  MORE_GITHUB_PROJECTS,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
} from '../data/portfolioData';

const FILTERS: Array<'All' | ProjectCategory> = ['All', 'AI & ML', 'Full-Stack', 'Research'];

const PRIORITY_ORDER: Record<'All' | ProjectCategory, string[]> = {
  All: [],
  'AI & ML': [
    'botnet-dga',
    'plant-disease-agentic',
    'face-sketch-siamese',
    'gnn-mds-nitc',
    'nyayapredict',
    'cravekart',
    'libris',
  ],
  'Full-Stack': [
    'cravekart',
    'cm-kerala-grievance',
    'libris',
    'nyayapredict',
  ],
  Research: ['botnet-dga', 'gnn-mds-nitc', 'plant-disease-agentic', 'face-sketch-siamese'],
};

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : [...PROJECTS.filter((p) => p.categories.includes(activeFilter))].sort((a, b) => {
          const order = PRIORITY_ORDER[activeFilter];
          return order.indexOf(a.id) - order.indexOf(b.id);
        });

  return (
    <section id="projects" className="py-16 sm:py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header & Underline Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 font-medium">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Projects &amp; Research
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/10 self-start w-full md:w-auto">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              const count =
                filter === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(filter)).length;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative pb-2.5 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? 'text-amber-300 font-semibold'
                      : 'text-zinc-500 hover:text-zinc-200'
                  }`}
                >
                  {filter} <span className="text-[10px] opacity-70">({count})</span>
                  {active && (
                    <motion.span
                      layoutId="projects-filter-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-amber-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Box-Free Editorial Project Rows with Smooth Spring Reordering */}
        <LayoutGroup>
          <div className="divide-y divide-white/10 border-y border-white/10">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout="position"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{
                    layout: { type: 'spring', stiffness: 320, damping: 32 },
                    opacity: { duration: 0.2 },
                  }}
                  className="py-6 sm:py-7 px-2 -mx-2 hover:bg-white/[0.025] transition-colors group grid md:grid-cols-12 gap-4 md:gap-6 lg:gap-8 items-start"
                >
              {/* Index & Title */}
              <div className="md:col-span-4 space-y-1.5">
                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="text-zinc-500 group-hover:text-amber-400 transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-zinc-600">/</span>
                  <span className="uppercase tracking-wider text-zinc-400">
                    {project.categories.join(' · ')}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-zinc-400">
                  {project.subtitle}
                </p>

                {project.highlight && (
                  <p className="font-mono text-xs text-amber-400 pt-1">
                    {project.highlight}
                  </p>
                )}
              </div>

              {/* Description & Stack */}
              <div className="md:col-span-5 space-y-3">
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {project.description}
                </p>

                {project.statusNote && (
                  <p className="inline-flex items-center gap-2 text-[11px] font-mono text-zinc-400 border-l-2 border-zinc-700 pl-2.5 py-0.5">
                    <Info className="w-3.5 h-3.5 shrink-0 text-amber-400" />
                    {project.statusNote}
                  </p>
                )}

                <p className="font-mono text-[11px] text-zinc-500 leading-relaxed">
                  {project.tech.join(' · ')}
                </p>
              </div>

              {/* Links */}
              <div className="md:col-span-3 flex flex-wrap md:flex-nowrap items-center md:justify-end gap-4 pt-1 whitespace-nowrap">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Source
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 text-xs font-semibold text-amber-300 transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    Live Demo
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </LayoutGroup>

        {/* Compact Open Source Strip (No Boxes) */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
              Additional Open-Source Repositories
            </h3>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:underline"
            >
              View all 22+ on GitHub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/10 pt-6">
            {MORE_GITHUB_PROJECTS.map((repo) => (
              <div
                key={repo.name}
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-sm text-white">
                      {repo.name}
                    </h4>
                    <div className="flex items-center gap-2">
                      {repo.liveUrl && (
                        <a
                          href={repo.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${repo.name} Live Demo`}
                          className="text-amber-400 hover:text-amber-300"
                        >
                          <Globe className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={repo.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${repo.name} GitHub`}
                        className="text-zinc-400 hover:text-white"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                    {repo.description}
                  </p>
                </div>
                <p className="font-mono text-[10px] text-zinc-500 mt-3">
                  {repo.tech.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

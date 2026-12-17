import { useEffect, useState } from 'react';
import { ArrowRight, Copy, FileDown, Github, Linkedin, Search, Terminal, X } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedProjects = PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q))
  );

  const goTo = (hash: string) => {
    onClose();
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 sm:pt-28 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-zinc-950 border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-amber-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to project, tech stack, or action..."
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-zinc-500 hover:text-white cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-4">
          {/* Quick Actions */}
          <div>
            <p className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Quick Actions
            </p>
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={() => {
                  onCopyEmail();
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-zinc-200 hover:bg-white/5 hover:text-amber-300 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Copy className="w-3.5 h-3.5 text-amber-400" />
                  Copy Email ({PROFILE.email})
                </span>
                <span className="font-mono text-[10px] text-zinc-500">Action</span>
              </button>

              <a
                href={PROFILE.resumePath}
                download="ADEEB_P_H__Resume.pdf"
                onClick={onClose}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-zinc-200 hover:bg-white/5 hover:text-amber-300 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileDown className="w-3.5 h-3.5 text-amber-400" />
                  Download Resume (PDF)
                </span>
                <span className="font-mono text-[10px] text-zinc-500">PDF</span>
              </a>

              <button
                type="button"
                onClick={() => goTo('#experience')}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-zinc-200 hover:bg-white/5 hover:text-amber-300 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                  Jump to Experience &amp; NIT Calicut Research
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-600" />
              </button>

              <div className="flex gap-1 pt-1 px-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] text-xs text-zinc-300 border border-white/10"
                >
                  <Github className="w-3.5 h-3.5" /> GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] text-xs text-zinc-300 border border-white/10"
                >
                  <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Projects */}
          <div>
            <p className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Projects ({matchedProjects.length})
            </p>
            <div className="space-y-0.5">
              {matchedProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    onSelectProject(project);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left hover:bg-white/5 group transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-semibold text-zinc-100 group-hover:text-amber-300">
                      {project.title}
                    </div>
                    <div className="text-[11px] text-zinc-500 truncate max-w-sm">
                      {project.subtitle}
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-amber-400/80">
                    Inspect ↗
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 py-2.5 border-t border-white/10 bg-zinc-900/50 flex items-center justify-between font-mono text-[10px] text-zinc-500">
          <span>Click a project to open its architecture dossier</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}

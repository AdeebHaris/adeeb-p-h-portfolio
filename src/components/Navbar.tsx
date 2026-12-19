import { useState } from 'react';
import { FileDown, Github, Linkedin, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Freelance', href: '#freelance' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Desktop Nav */}
        <nav className="hidden sm:flex items-center gap-6 md:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="sm:hidden p-1.5 -ml-1.5 rounded-lg text-zinc-300 hover:bg-white/10"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        {/* Actions */}
        <div className="flex items-center gap-3.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <span className="h-4 w-px bg-white/10" />
          <div className="inline-flex items-center gap-2 text-xs font-mono">
            <FileDown className="w-3.5 h-3.5 text-amber-300" />
            <a
              href={PROFILE.resumeFullStackUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-amber-300 hover:text-amber-200 transition-colors"
            >
              FS CV
            </a>
            <span className="text-zinc-600">/</span>
            <a
              href={PROFILE.resumeAiUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-amber-300 hover:text-amber-200 transition-colors"
            >
              AI CV
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="sm:hidden bg-zinc-950/95 backdrop-blur-xl border-b border-white/10 px-4 py-3">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-2 py-2 text-sm font-medium text-zinc-300 hover:text-amber-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

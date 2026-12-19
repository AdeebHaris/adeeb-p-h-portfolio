import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="border-t border-white/10 py-12 sm:py-16 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Callout */}
          <div className="lg:col-span-6 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
              Get in Touch
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Let&apos;s Build Something Meaningful.
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-md">
              Open to AI/ML engineering roles, full-stack product teams, and research
              collaborations.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={PROFILE.resumeFullStackUrl}
                download="ADEEB_P_H__FullStack_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-xs font-semibold text-zinc-950 transition-colors"
              >
                <FileDown className="w-4 h-4" />
                Full-Stack CV (PDF)
              </a>
              <a
                href={PROFILE.resumeAiUrl}
                download="ADEEB_P_H__AI_ML_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-transparent hover:bg-white/[0.04] border border-white/20 text-xs font-semibold text-zinc-100 transition-colors"
              >
                <FileDown className="w-4 h-4 text-amber-400" />
                AI/ML CV (PDF)
              </a>
            </div>
          </div>

          {/* Right Direct Channels (Hairline Rows, Zero Boxes) */}
          <div className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
            <div className="flex items-center justify-between py-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-3 text-sm text-zinc-100 hover:text-amber-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-amber-400" />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Copy Email"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={`tel:${PROFILE.phoneRaw}`}
              className="flex items-center justify-between py-4 text-sm text-zinc-100 hover:text-amber-300 transition-colors"
            >
              <span className="inline-flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-400" />
                {PROFILE.phone}
              </span>
              <span className="font-mono text-xs text-zinc-500">Call</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between py-4 text-sm text-zinc-100 hover:text-amber-300 transition-colors"
            >
              <span className="inline-flex items-center gap-3">
                <Github className="w-4 h-4 text-amber-400" />
                github.com/AdeebHaris
              </span>
              <ArrowUpRight className="w-4 h-4 text-zinc-500" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between py-4 text-sm text-zinc-100 hover:text-amber-300 transition-colors"
            >
              <span className="inline-flex items-center gap-3">
                <Linkedin className="w-4 h-4 text-amber-400" />
                linkedin.com/in/adeeb-p-h
              </span>
              <ArrowUpRight className="w-4 h-4 text-zinc-500" />
            </a>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>M.Tech AI · Full-Stack Engineering</span>
        </div>
      </div>
    </footer>
  );
}

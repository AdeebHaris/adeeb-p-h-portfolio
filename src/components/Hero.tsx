import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileDown, MousePointer2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  const [cursor, setCursor] = useState({ x: 50, y: 40, active: false });

  const handlePhotoMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y, active: true });
  };

  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-12 gap-10 sm:gap-8 lg:gap-16 items-center">
          {/* Left: Clean, Spacious Intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="sm:col-span-7 space-y-6 lg:space-y-7"
          >
            <p className="font-mono text-xs tracking-wider uppercase border-l-2 border-amber-400 pl-3 text-amber-300">
              Open to AI/ML &amp; Full-Stack Roles{' '}
              <span className="text-zinc-500">· {PROFILE.location}</span>
            </p>

            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                Hi, I&apos;m{' '}
                <span className="font-serif italic font-medium text-amber-300">
                  {PROFILE.name}
                </span>
                .
              </h1>
              <p className="text-zinc-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl">
                {PROFILE.tagline}. I turn machine learning research and modern web
                engineering into fast, reliable software.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold text-sm transition-colors"
              >
                Explore Work
                <ArrowDown className="w-4 h-4" />
              </a>

              <div className="inline-flex items-center border border-white/20 divide-x divide-white/15 text-sm">
                <a
                  href={PROFILE.resumeFullStackUrl}
                  download="ADEEB_P_H__FullStack_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-3 bg-transparent hover:bg-white/[0.04] text-zinc-100 font-medium transition-colors"
                >
                  <FileDown className="w-4 h-4 text-amber-400" />
                  Full-Stack CV
                </a>
                <a
                  href={PROFILE.resumeAiUrl}
                  download="ADEEB_P_H__AI_ML_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-3 bg-transparent hover:bg-white/[0.04] text-zinc-100 font-medium transition-colors"
                >
                  AI/ML CV
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Clean B&W Portrait with Silent Spotlight Color Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="sm:col-span-5 flex justify-center sm:justify-end"
          >
            <div
              onMouseMove={handlePhotoMove}
              onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
              className="relative w-64 sm:w-full max-w-sm aspect-[4/4.6] overflow-hidden border border-white/15 bg-gradient-to-b from-stone-200 to-stone-300 cursor-none select-none"
            >
              <img
                src="/avatar.png"
                alt={PROFILE.name}
                className="w-full h-full object-cover object-top grayscale contrast-110"
                draggable={false}
              />

              <img
                src="/avatar.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                style={{
                  maskImage: cursor.active
                    ? `radial-gradient(circle 125px at ${cursor.x}% ${cursor.y}%, black 0%, rgba(0,0,0,0.6) 45%, transparent 100%)`
                    : 'radial-gradient(circle 0px at 50% 50%, black 0%, transparent 100%)',
                  WebkitMaskImage: cursor.active
                    ? `radial-gradient(circle 125px at ${cursor.x}% ${cursor.y}%, black 0%, rgba(0,0,0,0.6) 45%, transparent 100%)`
                    : 'radial-gradient(circle 0px at 50% 50%, black 0%, transparent 100%)',
                }}
                className="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-150"
              />

              {/* Simple Modern Pointer Cursor */}
              {cursor.active && (
                <div
                  aria-hidden="true"
                  style={{ left: `${cursor.x}%`, top: `${cursor.y}%` }}
                  className="pointer-events-none absolute -translate-x-0.5 -translate-y-0.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
                >
                  <MousePointer2 className="w-5 h-5 text-zinc-950 fill-amber-400" />
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

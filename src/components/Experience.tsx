import { motion } from 'framer-motion';
import { ArrowUpRight, Award } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="py-12 sm:py-16 border-t border-white/10 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="space-y-2 mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 font-medium">
            Career &amp; Research
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Experience
          </h2>
        </div>

        {/* Hairline-Divided Experience Rows (Zero Boxes) */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {EXPERIENCES.map((exp, idx) => {
            const isResearch = exp.type === 'Research';
            return (
              <motion.div
                key={`${exp.role}-${exp.period}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="py-6 sm:py-7 grid md:grid-cols-12 gap-3 md:gap-6 lg:gap-8 items-start"
              >
                <div className="md:col-span-3 space-y-1">
                  <div className="font-mono text-xs text-zinc-400 tabular-nums">
                    {exp.period}
                  </div>
                  <div
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      isResearch ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    // {exp.type}
                  </div>
                </div>

                <div className="md:col-span-4">
                  <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                  <p className="text-sm text-zinc-400 mt-0.5">{exp.organization}</p>
                </div>

                <div className="md:col-span-5 space-y-3">
                  <ul className="space-y-2">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-zinc-300 leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="mt-2 w-1 h-1 rounded-full bg-amber-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="font-mono text-[11px] text-zinc-500">
                      {exp.tech.join(' · ')}
                    </p>
                    {exp.certificateUrl && (
                      <a
                        href={encodeURI(exp.certificateUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:underline shrink-0"
                      >
                        <Award className="w-3.5 h-3.5" />
                        Certificate
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

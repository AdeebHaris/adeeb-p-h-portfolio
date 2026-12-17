import { motion } from 'framer-motion';
import { EDUCATION, SKILL_GROUPS } from '../data/portfolioData';

export function SkillsAndEducation() {
  return (
    <>
      {/* Skills (4-Column Architectural Hairline Grid, Zero Boxes) */}
      <section id="skills" className="py-12 sm:py-16 border-t border-white/10 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="space-y-2 mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 font-medium">
              Technical Arsenal
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Skills &amp; Technologies
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/10 pt-8">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-base font-bold text-white">{group.title}</h3>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <ul className="space-y-1.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-amber-300 transition-colors"
                    >
                      <span className="text-amber-400/70">—</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education (Clean Hairline Rows) */}
      <section id="education" className="py-12 sm:py-16 border-t border-white/10 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="space-y-2 mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 font-medium">
              Academic Foundation
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Education
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="py-6 grid md:grid-cols-12 gap-3 md:gap-6 lg:gap-8 items-start"
              >
                <div className="md:col-span-3 font-mono text-xs text-zinc-400">
                  {edu.period}
                </div>
                <div className="md:col-span-6">
                  <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                  <p className="text-sm text-amber-300 mt-0.5">{edu.institution}</p>
                  <p className="text-xs text-zinc-400 mt-2">{edu.focus}</p>
                </div>
                <div className="md:col-span-3 md:text-right font-mono text-sm font-semibold text-amber-300 tabular-nums">
                  CGPA {edu.cgpa}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

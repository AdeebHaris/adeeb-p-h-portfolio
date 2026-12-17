import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { CLIENT_WORKS } from '../data/portfolioData';

export function Freelance() {
  return (
    <section id="freelance" className="py-12 sm:py-16 border-t border-white/10 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 font-medium">
              Client Commissions
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Freelance Works
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
            Private e-commerce platforms engineered end-to-end for independent retail brands,
            currently in final pre-launch stages.
          </p>
        </div>

        {/* 2-Column Editorial Split (Box-Free Hairline Dividers) */}
        <div className="grid md:grid-cols-2 border-y border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {CLIENT_WORKS.map((work, idx) => (
            <motion.article
              key={work.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="py-8 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-serif italic text-3xl text-amber-300/80 group-hover:text-amber-300 transition-colors">
                    0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    <Lock className="w-3 h-3 text-amber-400" />
                    Private Client Build
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {work.title}
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 mt-1">
                    {work.subtitle}
                  </p>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {work.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4 font-mono text-[11px]">
                <span className="text-amber-300">{work.status}</span>
                <span className="text-zinc-500">Storefront · Admin · Checkout</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

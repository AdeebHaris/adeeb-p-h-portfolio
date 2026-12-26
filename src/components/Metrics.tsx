import { motion } from 'framer-motion';

interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
  category: string;
}

const METRICS: HighlightMetric[] = [
  {
    category: 'Academics',
    value: '9.07 / 10',
    label: 'M.Tech AI CGPA',
    detail: 'APJ Abdul Kalam Technological University (following 8.28 in M.Sc CS).',
  },
  {
    category: 'Full-Stack Scale',
    value: '47 APIs',
    label: 'CraveKart Backend',
    detail: '10 PostgreSQL tables, 4 RBAC roles, and 25s keep-alive SSE streaming.',
  },
  {
    category: 'Multimodal AI',
    value: '95.0%',
    label: 'AgriAgent Test Accuracy',
    detail: '97.33% augmented accuracy using CLIP ViT-B/32 cross-attention + 5 ReAct tools.',
  },
  {
    category: 'RAG Engineering',
    value: '293 MB',
    label: 'FinBase RAG Footprint',
    detail: 'Hybrid ChromaDB ONNX + BM25 RRF running within Render’s 512 MB tier (7/7 held-out pass).',
  },
  {
    category: 'Experience',
    value: '3 Roles',
    label: 'Industry & Research Internships',
    detail: 'Netstratum Technologies, NIT Calicut Research, and Luminar Technolab.',
  },
  {
    category: 'Shipping',
    value: '5 Live',
    label: 'Production Deployments',
    detail: 'CraveKart, Libris, FinBase RAG, NyayaPredict, and Grievance Portal on Vercel & Render.',
  },
];

export function Metrics() {
  return (
    <section id="metrics" className="py-12 sm:py-16 border-t border-white/10 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 font-medium">
              Verified Benchmarks
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              By the Numbers
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
            Measurable outcomes across graduate academics, production full-stack systems, and
            applied AI evaluations.
          </p>
        </div>

        {/* Box-Free 3x2 Hairline Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-y border-white/10 divide-y sm:divide-y-0 sm:gap-x-8">
          {METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className={`py-6 space-y-1.5 ${
                idx >= 3 ? 'lg:border-t lg:border-white/10' : ''
              } ${idx >= 2 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''} ${
                idx >= 3 ? 'lg:!border-t lg:!border-white/10' : ''
              }`}
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                {item.category}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight tabular-nums">
                {item.value}
              </div>
              <div className="text-sm font-semibold text-amber-300 pt-0.5">
                {item.label}
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

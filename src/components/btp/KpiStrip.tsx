import React from 'react';
import { motion } from 'framer-motion';
import { kpiMock } from '../../data/btpMock';

type Kpi = (typeof kpiMock)[number];

export function KpiStrip({ items }: { items: Kpi[] }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
      {items.map((k, i) => (
        <motion.div
          key={k.label}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6, scale: 1.01 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-5 shadow-xl shadow-black/30"
        >
          <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#4A90E2]/20 blur-2xl transition-opacity group-hover:opacity-100" />
          <p className="text-xs font-medium uppercase tracking-wide text-white/55">{k.label}</p>
          <p className="mt-2 text-2xl font-bold text-white sm:text-3xl" style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}>
            {k.valeur}
          </p>
          <p className={`mt-2 text-xs font-semibold ${k.positif ? 'text-emerald-400' : 'text-amber-300'}`}>{k.delta}</p>
        </motion.div>
      ))}
    </div>
  );
}

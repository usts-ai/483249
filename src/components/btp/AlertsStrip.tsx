import React from 'react';
import { motion } from 'framer-motion';
import { alertesMock } from '../../data/btpMock';

export function AlertsStrip() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {alertesMock.map((a, i) => (
        <motion.div
          key={a.message}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ scale: 1.01 }}
          className={`flex items-start gap-3 rounded-2xl border px-4 py-3 ${
            a.niveau === 'warning'
              ? 'border-amber-500/30 bg-amber-500/10'
              : 'border-[#4A90E2]/30 bg-[#4A90E2]/10'
          }`}
        >
          <span
            className={`mt-0.5 inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
              a.niveau === 'warning' ? 'bg-amber-500/30 text-amber-100' : 'bg-[#4A90E2]/30 text-sky-100'
            }`}
          >
            !
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/60">{a.type}</p>
            <p className="mt-1 text-sm text-white/90">{a.message}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { tachesBudgetMock } from '../../data/btpMock';

export function TachesBudget() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#D2B48C]">Suivi des taches</p>
        <p className="text-lg font-bold text-white">Budget heures consomme</p>
      </div>
      <div className="space-y-4">
        {tachesBudgetMock.map((t, i) => {
          const ratio = Math.min(100, Math.round((t.consomme / t.budget) * 100));
          return (
            <motion.div
              key={t.nom}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
            >
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-medium text-white">{t.nom}</span>
                <span className="text-white/55">
                  {t.consomme}h / {t.budget}h
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className={`h-full rounded-full ${
                    ratio > 90 ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-gradient-to-r from-[#355E3B] to-[#4A90E2]'
                  }`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${ratio}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <p className="mt-2 text-xs text-white/45">{ratio}% du budget utilise (mock)</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { heuresParJourMock, repartitionTachesMock } from '../../data/btpMock';

const maxH = Math.max(...heuresParJourMock.map((d) => d.heures), 1);

export function ChartsSection() {
  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/10 bg-[#14181c]/80 p-5 shadow-inner shadow-black/40 lg:col-span-3"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D2B48C]">Volume horaire</p>
            <p className="mt-1 text-lg font-bold text-white">Semaine en cours</p>
          </div>
          <span className="rounded-full bg-[#355E3B]/40 px-3 py-1 text-xs font-semibold text-emerald-200">Mock</span>
        </div>
        <div className="mt-6 flex h-52 items-end justify-between gap-1.5 sm:gap-2">
          {heuresParJourMock.map((d, i) => {
            const px = Math.round((d.heures / maxH) * 168);
            return (
              <div key={d.jour} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="relative flex h-[168px] w-full max-w-[2.5rem] flex-col justify-end sm:max-w-[3rem]">
                  <motion.span
                    className="absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold text-white/90 sm:text-xs"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.05 }}
                  >
                    {d.heures}h
                  </motion.span>
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: px }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-[#355E3B] via-[#4A90E2] to-[#7D7D7D]/80"
                  />
                </div>
                <span className="text-[10px] font-semibold text-white/50 sm:text-xs">{d.jour}</span>
              </div>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/10 bg-[#14181c]/80 p-5 lg:col-span-2"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-[#D2B48C]">Repartition</p>
        <p className="mt-1 text-lg font-bold text-white">Heures par famille de tache</p>
        <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
          <motion.div
            className="relative h-40 w-40 rounded-full p-[10px] shadow-inner shadow-black/50"
            initial={{ rotate: -20, opacity: 0 }}
            whileInView={{ rotate: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: (() => {
                let acc = 0;
                const parts = repartitionTachesMock.map((s) => {
                  const start = acc;
                  acc += s.pct;
                  return `${s.couleur} ${start}% ${acc}%`;
                });
                return `conic-gradient(${parts.join(', ')})`;
              })(),
            }}
          >
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0c0f12]">
              <span className="text-xs font-bold text-white">Total</span>
            </div>
          </motion.div>
          <ul className="w-full max-w-xs space-y-2 text-sm">
            {repartitionTachesMock.map((s, i) => (
              <motion.li
                key={s.nom}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 px-3 py-2"
              >
                <span className="flex items-center gap-2 text-white/80">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.couleur }} />
                  {s.nom}
                </span>
                <span className="font-semibold text-white">{s.pct}%</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

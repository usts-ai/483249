import React from 'react';
import { motion } from 'framer-motion';
import { pointagesRecentsMock } from '../../data/btpMock';

const couleurStatut: Record<string, string> = {
  Valide: 'bg-emerald-500/20 text-emerald-300 ring-emerald-500/30',
  'En revision': 'bg-amber-500/20 text-amber-200 ring-amber-500/30',
  Brouillon: 'bg-white/10 text-white/70 ring-white/15',
};

export function PointageTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#14181c]/90"
    >
      <div className="flex flex-col gap-2 border-b border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D2B48C]">Derniers pointages</p>
          <p className="text-lg font-bold text-white">Equipes et plages horaires</p>
        </div>
        <span className="text-xs text-white/50">Donnees fictives</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-white/45">
              <th className="whitespace-nowrap px-4 py-3 sm:px-6">Equipe</th>
              <th className="whitespace-nowrap px-4 py-3 sm:px-6">Chantier</th>
              <th className="whitespace-nowrap px-4 py-3 sm:px-6">Debut</th>
              <th className="whitespace-nowrap px-4 py-3 sm:px-6">Fin</th>
              <th className="whitespace-nowrap px-4 py-3 sm:px-6">Statut</th>
            </tr>
          </thead>
          <tbody>
            {pointagesRecentsMock.map((p, i) => (
              <motion.tr
                key={`${p.equipe}-${i}`}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-white/5 hover:bg-white/[0.03]"
              >
                <td className="whitespace-nowrap px-4 py-3 font-medium text-white sm:px-6">{p.equipe}</td>
                <td className="whitespace-nowrap px-4 py-3 text-white/70 sm:px-6">{p.chantier}</td>
                <td className="whitespace-nowrap px-4 py-3 text-white/60 sm:px-6">{p.debut}</td>
                <td className="whitespace-nowrap px-4 py-3 text-white/60 sm:px-6">{p.fin}</td>
                <td className="whitespace-nowrap px-4 py-3 sm:px-6">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${couleurStatut[p.statut] || ''}`}>
                    {p.statut}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

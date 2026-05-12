import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  { nom: 'LinkedIn', href: 'https://www.linkedin.com' },
  { nom: 'YouTube', href: 'https://www.youtube.com' },
  { nom: 'X', href: 'https://x.com' },
];

export function BtpFooter() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#12161a] to-[#0c0f12]">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#4A90E2]/20 blur-3xl"
        animate={{ x: [0, 40, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#355E3B]/25 blur-3xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold text-white">Pointage Pro BTP</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/60">
              Prototype visuel pour le suivi des equipes, le pointage par tache et la preparation des elements de paie. Aucune donnee reelle.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D2B48C]">Liens rapides</p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {['Mentions legales', 'Politique de confidentialite', 'Support terrain', "Centre d'aide"].map((t) => (
                <li key={t}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 6, color: '#ffffff' }}
                    className="inline-block border-b border-transparent transition-colors hover:border-[#4A90E2]"
                  >
                    {t}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D2B48C]">Reseaux</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.nom}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/85 shadow-inner shadow-white/5"
                >
                  <span className="inline-block h-2 w-2 rounded-full bg-[#4A90E2]" />
                  {s.nom}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>2026 Demo interne BTP. Tous droits reserves.</p>
          <p className="rounded-full border border-white/10 px-3 py-1">Version interface 0.1</p>
        </div>
      </div>
    </footer>
  );
}

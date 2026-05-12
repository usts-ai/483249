import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const liens = [
  { id: 'vue', label: "Vue d'ensemble" },
  { id: 'pointage', label: 'Pointage' },
  { id: 'taches', label: 'Taches' },
  { id: 'rh', label: 'RH et exports' },
];

type Props = {
  sectionActive: string;
  onSectionChange: (id: string) => void;
};

export function BtpHeader({ sectionActive, onSectionChange }: Props) {
  const [menuOuvert, setMenuOuvert] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#1a1f24]/85 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4A90E2] to-[#355E3B] text-sm font-extrabold text-white shadow-lg shadow-[#4A90E2]/30"
          >
            BT
          </motion.div>
          <div className="leading-tight">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B48C]">Chantier connecte</p>
            <p className="text-sm font-bold text-white sm:text-base">Pointage Pro BTP</p>
          </div>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {liens.map((l) => {
            const actif = sectionActive === l.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => onSectionChange(l.id)}
                className="relative rounded-lg px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                {l.label}
                {actif && (
                  <motion.span
                    layout
                    className="absolute inset-0 -z-10 rounded-lg bg-white/10 ring-1 ring-white/15"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <motion.span
            whileHover={{ scale: 1.03 }}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
          >
            Demo terrain
          </motion.span>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white md:hidden"
          onClick={() => setMenuOuvert((v) => !v)}
          aria-label="Menu"
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <motion.span animate={{ rotate: menuOuvert ? 45 : 0, y: menuOuvert ? 6 : 0 }} className="block h-0.5 w-5 bg-white" />
            <motion.span animate={{ opacity: menuOuvert ? 0 : 1 }} className="block h-0.5 w-5 bg-white" />
            <motion.span animate={{ rotate: menuOuvert ? -45 : 0, y: menuOuvert ? -6 : 0 }} className="block h-0.5 w-5 bg-white" />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {menuOuvert && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#14181c] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {liens.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    onSectionChange(l.id);
                    setMenuOuvert(false);
                  }}
                  className={`rounded-lg px-3 py-2 text-left text-sm font-medium ${
                    sectionActive === l.id ? 'bg-white/10 text-white' : 'text-white/75'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

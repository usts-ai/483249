import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const IMG_HERO =
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=85&auto=format&fit=crop';

export function HeroBanner() {
  const wrap = useRef<HTMLDivElement>(null);

  return (
    <div ref={wrap} className="relative min-h-[52vh] overflow-hidden sm:min-h-[58vh]">
      <motion.div
        aria-hidden
        className="absolute inset-0 scale-110"
        initial={{ y: 0 }}
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img
          src={IMG_HERO}
          alt=""
          className="h-full w-full object-cover opacity-90"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0f12]/95 via-[#0c0f12]/75 to-[#355E3B]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f12] via-transparent to-transparent" />
      </motion.div>

      <div className="relative mx-auto flex max-w-7xl flex-col justify-end gap-6 px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-36">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="max-w-3xl"
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            className="text-xs font-semibold uppercase tracking-[0.35em] text-[#D2B48C]"
          >
            Tableau de bord interne
          </motion.p>
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
            className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
          >
            Pointage d&apos;heures, taches et ratios pour vos chantiers BTP
          </motion.h1>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="mt-4 max-w-2xl text-base text-white/75 sm:text-lg"
          >
            Visualisez en un clin d&apos;oeil les heures saisies, la repartition par tache et les signaux utiles au service RH. Interface conçue pour le terrain, fluide sur mobile.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="flex flex-wrap gap-3"
        >
          {['Pointage rapide', 'Suivi taches', 'Exports paie'].map((t, i) => (
            <motion.span
              key={t}
              whileHover={{ scale: 1.04, y: -2 }}
              className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur-md sm:text-sm"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

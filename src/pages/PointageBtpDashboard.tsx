import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BtpHeader } from '../components/btp/BtpHeader';
import { BtpFooter } from '../components/btp/BtpFooter';
import { HeroBanner } from '../components/btp/HeroBanner';
import { KpiStrip } from '../components/btp/KpiStrip';
import { ChartsSection } from '../components/btp/ChartsSection';
import { PointageTable } from '../components/btp/PointageTable';
import { AlertsStrip } from '../components/btp/AlertsStrip';
import { TachesBudget } from '../components/btp/TachesBudget';
import { chantiersMock, kpiMock } from '../data/btpMock';

const IMG_BATIMENT = 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80&auto=format&fit=crop';
const IMG_CHANTIER = 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80&auto=format&fit=crop';
const IMG_SECURITE = 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&q=80&auto=format&fit=crop';
const IMG_PEXELS = 'https://images.pexels.com/photos/159358/construction-site-build-construction-work-159358.jpeg?auto=compress&cs=tinysrgb&w=1200';

const variantsContenu = {
  initial: { opacity: 0, y: 16, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -12, filter: 'blur(4px)' },
};

export default function PointageBtpDashboard() {
  const [section, setSection] = useState('vue');

  return (
    <div className="min-h-screen bg-[#0c0f12] text-white antialiased" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <BtpHeader sectionActive={section} onSectionChange={setSection} />
      <HeroBanner />

      <main className="relative -mt-8 space-y-10 pb-8 sm:-mt-10 sm:space-y-14 sm:pb-12">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#4A90E2]/10 to-transparent" />

        <section className="relative z-10 space-y-6">
          <KpiStrip items={kpiMock} />
        </section>

        <section className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
              <motion.div className="overflow-hidden rounded-2xl border border-white/10 lg:col-span-7">
                <div className="grid sm:grid-cols-2">
                  <div className="relative min-h-[200px] sm:min-h-[240px]">
                    <img src={IMG_CHANTIER} alt="" className="h-full w-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f12] via-transparent to-transparent" />
                    <p className="absolute bottom-3 left-3 text-sm font-semibold text-white">Terrain et coordination</p>
                  </div>
                  <div className="relative min-h-[200px] sm:min-h-[240px]">
                    <img src={IMG_BATIMENT} alt="" className="h-full w-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f12] via-transparent to-transparent" />
                    <p className="absolute bottom-3 left-3 text-sm font-semibold text-white">Vision projet</p>
                  </div>
                </div>
              </motion.div>

              <motion.div className="flex flex-col gap-4 lg:col-span-5">
                <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/10">
                  <img src={IMG_SECURITE} alt="" className="h-44 w-full object-cover sm:h-full sm:min-h-[180px]" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0c0f12]/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#D2B48C]">Sécurité</p>
                    <p className="mt-1 max-w-xs text-sm text-white/85">
                      {"Alertes qualifications et échéances CACES mises en avant pour les chefs de chantier."}
                    </p>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-2xl border border-white/10">
                  <img src={IMG_PEXELS} alt="" className="h-36 w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f12] to-transparent" />
                  <p className="absolute bottom-3 left-3 text-xs text-white/80">{"Chantier en activité (illustration)"}</p>
                </div>
              </motion.div>
          </div>
        </section>

        <section className="relative z-10 mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D2B48C]">Pilotage</p>
              <h2 className="text-2xl font-bold sm:text-3xl" style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}>
                Zones du tableau de bord
              </h2>
            </div>
            <p className="max-w-xl text-sm text-white/55">
              {"Sélectionnez une section pour réorganiser le focus. Transitions fluides, sans logique métier."}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {section === 'vue' && (
              <motion.div
                key="vue"
                variants={variantsContenu}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-8"
              >
                <ChartsSection />
                <div className="grid gap-6 lg:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-[#14181c]/80 p-5 lg:col-span-2">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#D2B48C]">Chantiers suivis</p>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {chantiersMock.map((c, i) => (
                        <motion.div
                          key={c.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.08 }}
                          whileHover={{ y: -4 }}
                          className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                        >
                          <p className="text-sm font-bold text-white">{c.nom}</p>
                          <p className="text-xs text-white/50">{c.code}</p>
                          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-[#4A90E2] to-[#355E3B]"
                              initial={{ width: 0 }}
                              animate={{ width: `${c.avancement}%` }}
                              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                            />
                          </div>
                          <p className="mt-2 text-xs text-white/45">{"Avancement estimé "}{c.avancement}%</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#14181c]/80 p-5">
                    <TachesBudget />
                  </div>
                </div>
                <AlertsStrip />
              </motion.div>
            )}

            {section === 'pointage' && (
              <motion.div
                key="pointage"
                variants={variantsContenu}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <PointageTable />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid gap-4 md:grid-cols-3"
                >
                  {['Saisie terrain', 'Deplacements', 'Validation conducteur'].map((t, i) => (
                    <motion.div
                      key={t}
                      whileHover={{ scale: 1.02 }}
                      className="rounded-2xl border border-dashed border-white/20 bg-white/[0.03] p-5 text-center"
                    >
                      <p className="text-sm font-semibold text-white">{t}</p>
                      <p className="mt-2 text-xs text-white/45">Action visuelle {i + 1} (non fonctionnelle)</p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}

            {section === 'taches' && (
              <motion.div
                key="taches"
                variants={variantsContenu}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 lg:grid-cols-2"
              >
                <div className="rounded-2xl border border-white/10 bg-[#14181c]/80 p-6">
                  <TachesBudget />
                </div>
                <div className="space-y-4">
                  <ChartsSection />
                </div>
              </motion.div>
            )}

            {section === 'rh' && (
              <motion.div
                key="rh"
                variants={variantsContenu}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 md:grid-cols-3"
              >
                {[
                  { titre: 'Recap hebdomadaire', sous: 'PDF, Excel, CSV (mock)' },
                  { titre: 'Recap mensuel', sous: 'Interim et permanents' },
                  { titre: 'Exports paie', sous: "Fichiers prêts à contrôler" },
                ].map((b, i) => (
                  <motion.div
                    key={b.titre}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -6 }}
                    className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#355E3B]/30 to-[#14181c] p-6 shadow-lg"
                  >
                    <p className="text-lg font-bold text-white">{b.titre}</p>
                    <p className="mt-2 text-sm text-white/60">{b.sous}</p>
                    <motion.span
                      className="mt-6 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80"
                      whileTap={{ scale: 0.95 }}
                    >
                      Bouton fictif
                    </motion.span>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <BtpFooter />
    </div>
  );
}

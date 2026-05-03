// ════════════════════════════════════════
// 📄 src/components/formations/FormationStatsRow.jsx
// ════════════════════════════════════════
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Banknote, BadgeCheck, TrendingUp } from 'lucide-react';

// ── Helpers ─────────────────────────────────
function calculateStats(formations = [], totalCount = null) {
  // Use totalCount from API if available, otherwise count from formations array
  const total = totalCount !== null ? totalCount : formations.length;
  const published = formations.filter(f => f.est_publiee).length;
  const inscriptions = formations.reduce((sum, f) => sum + (f.nb_inscriptions ?? 0), 0);
  const avgCompletion = formations.length > 0 
    ? Math.round(formations.reduce((sum, f) => sum + (f.completion_pourcentage ?? 0), 0) / formations.length)
    : 0;

  return [
    {
      id: 1,
      label: 'Total Cours',
      display: total.toString(),
      sub: `${published} publié${published > 1 ? 's' : ''}`,
      subColor: 'text-primary',
      icon: BookOpen,
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
      accent: 'border-primary',
      SubIcon: TrendingUp,
    },
    {
      id: 2,
      label: 'Inscriptions',
      display: inscriptions.toLocaleString(),
      sub: 'étudiants inscrits',
      subColor: 'text-secondary-container',
      icon: Users,
      iconBg: 'bg-secondary-container/10',
      iconColor: 'text-on-secondary-container',
      accent: 'border-secondary-container',
      SubIcon: Users,
    },
    {
      id: 3,
      label: 'Taux Complétion',
      display: `${avgCompletion}%`,
      sub: 'moyenne globale',
      subColor: 'text-slate-400',
      icon: BadgeCheck,
      iconBg: 'bg-tertiary/10',
      iconColor: 'text-tertiary',
      accent: 'border-tertiary',
      SubIcon: null,
      progress: avgCompletion,
    },
    {
      id: 4,
      label: 'Brouillons',
      display: totalCount !== null ? '—' : (total - published).toString(),
      sub: totalCount !== null ? 'stats partielles' : 'cours non publiés',
      subColor: 'text-slate-400',
      icon: Banknote,
      iconBg: 'bg-surface-container-highest/30',
      iconColor: 'text-on-surface-variant',
      accent: 'border-surface-container-highest',
      SubIcon: null,
    },
  ];
}

// ── Stagger variants ──────────────────────
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

// ── FormationStatsRow ─────────────────────
export default function FormationStatsRow({ formations = [], totalCount = null }) {
  const stats = calculateStats(formations, totalCount);

  return (
    <motion.section
      aria-label="Statistiques formations"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.article
            key={stat.id}
            variants={item}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className={`bg-surface-container-lowest p-6 rounded-2xl flex items-start justify-between border-l-4 ${stat.accent}`}
            style={{ boxShadow: '0 4px 24px -8px rgba(18,28,42,0.08)' }}
          >
            {/* Left */}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                {stat.label}
              </p>
              <h3 className="text-2xl font-bold font-headline text-on-surface">
                {stat.display}
              </h3>

              {/* Sub info */}
              {stat.sub && (
                <p className={`text-xs font-bold mt-2 flex items-center gap-1 ${stat.subColor}`}>
                  {stat.SubIcon && <stat.SubIcon size={12} strokeWidth={2} />}
                  {stat.sub}
                </p>
              )}

              {/* Progress bar (completion rate) */}
              {stat.progress != null && (
                <div className="w-24 h-1.5 bg-surface-container mt-3 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-tertiary rounded-full"
                    style={{ width: `${stat.progress}%` }}
                  />
                </div>
              )}
            </div>

            {/* Icon */}
            <div className={`${stat.iconBg} p-3 rounded-xl shrink-0 ml-4`}>
              <Icon size={20} strokeWidth={1.5} className={stat.iconColor} />
            </div>
          </motion.article>
        );
      })}
    </motion.section>
  );
}

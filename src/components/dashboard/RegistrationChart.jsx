// ════════════════════════════════════════
// 📄 src/components/dashboard/RegistrationChart.jsx
// ════════════════════════════════════════
'use client';

import { motion } from 'framer-motion';
import { registrationChartData } from '@/lib/mockData';

// ── RegistrationChart ────────────────────
export default function RegistrationChart() {
  return (
    <motion.div
      className="bg-surface-container-lowest p-8 rounded-3xl"
      style={{ boxShadow: '32px 0 64px -20px rgba(18,28,42,0.06)' }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {/* ── Header ── */}
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-lg font-bold font-headline text-on-surface">
          Registration Trends
        </h3>
        <select
          className="bg-surface-container-low rounded-lg text-xs font-semibold py-1.5 px-3 outline-none text-on-surface border-none cursor-pointer"
          aria-label="Période du graphique"
          defaultValue="6months"
        >
          <option value="6months">Last 6 Months</option>
          <option value="year">Last Year</option>
        </select>
      </div>

      {/* ── Bar chart ── */}
      <div className="h-64 flex items-end justify-between gap-4 px-2" role="img" aria-label="Graphique tendances d'inscription">
        {registrationChartData.map(({ month, height, active }) => (
          <div key={month} className="flex-1 flex flex-col items-center gap-2">
            <motion.div
              className={[
                'w-full rounded-t-xl relative overflow-hidden',
                height,
                active ? 'bg-primary-container shadow-lg' : 'bg-emerald-50',
              ].join(' ')}
              style={active ? { boxShadow: '0 8px 24px -4px rgba(0,110,47,0.25)' } : {}}
              initial={{ scaleY: 0, originY: 1 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.05 }}
            >
              {!active && (
                <div className="absolute bottom-0 w-full h-1/2 bg-primary/10" />
              )}
            </motion.div>
            <span
              className={`text-[10px] font-bold ${active ? 'text-primary' : 'text-slate-400'}`}
            >
              {month}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

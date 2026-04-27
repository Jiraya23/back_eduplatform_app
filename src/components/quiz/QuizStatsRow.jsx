// ════════════════════════════════════════
// 📄 src/components/quiz/QuizStatsRow.jsx
// ════════════════════════════════════════
'use client';

import { motion } from 'framer-motion';
import { ClipboardCheck, TrendingUp, Users, ClockAlert } from 'lucide-react';

const STATS = [
  {
    label: 'Total Quizzes',
    value: '142',
    Icon: ClipboardCheck,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-primary',
    accent: 'border-primary',
  },
  {
    label: 'Avg. Pass Rate',
    value: '78.4%',
    Icon: TrendingUp,
    iconBg: 'bg-amber-50',
    iconColor: 'text-secondary',
    accent: '',
  },
  {
    label: 'Submissions',
    value: '3,920',
    Icon: Users,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    accent: '',
  },
  {
    label: 'Needs Review',
    value: '12',
    Icon: ClockAlert,
    iconBg: 'bg-red-50',
    iconColor: 'text-tertiary',
    accent: '',
  },
];

export default function QuizStatsRow() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
      {STATS.map(({ label, value, Icon, iconBg, iconColor, accent }, i) => (
        <motion.div
          key={label}
          className={`bg-surface-container-lowest p-6 rounded-xl flex items-center gap-4 ${accent ? `border-l-4 ${accent}` : ''}`}
          style={{ boxShadow: '0 2px 12px -4px rgba(18,28,42,0.08)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut', delay: i * 0.07 }}
        >
          <div className={`${iconBg} p-3 rounded-xl ${iconColor}`}>
            <Icon size={22} strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{label}</p>
            <p className="text-2xl font-bold text-on-surface">{value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

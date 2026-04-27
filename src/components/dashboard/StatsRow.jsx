// ════════════════════════════════════════
// 📄 src/components/dashboard/StatsRow.jsx
// ════════════════════════════════════════
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Users, CheckCircle, FileEdit } from 'lucide-react';
import { dashboardStats } from '@/lib/mockData';

// ── Icon map ─────────────────────────────
const ICONS = { GraduationCap, Users, CheckCircle, FileEdit };

// ── Animated counter ─────────────────────
function AnimatedNumber({ target }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const step = 16;
    const increment = target / (duration / step);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count.toLocaleString()}</span>;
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

// ── Icon style per card ───────────────────
const iconStyles = {
  slate:     { bg: 'bg-surface-container',     icon: 'text-slate-400' },
  primary:   { bg: 'bg-emerald-50',             icon: 'text-primary' },
  secondary: { bg: 'bg-amber-50',               icon: 'text-secondary' },
};

// ── StatsRow ─────────────────────────────
export default function StatsRow() {
  return (
    <motion.section
      aria-label="Statistiques générales"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {dashboardStats.map(({ id, label, value, icon, color }) => {
        const Icon  = ICONS[icon];
        const style = iconStyles[color] || iconStyles.slate;

        return (
          <motion.article
            key={id}
            variants={item}
            whileHover={{ y: -2, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="bg-surface-container-lowest p-6 rounded-3xl relative overflow-hidden"
            style={{ boxShadow: '32px 0 64px -20px rgba(18,28,42,0.06)' }}
          >
            <div className="relative z-10">
              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl ${style.bg} flex items-center justify-center mb-4`}>
                <Icon size={22} strokeWidth={1.5} className={style.icon} />
              </div>
              {/* Label */}
              <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
              {/* Value */}
              <h3 className="text-3xl font-bold font-headline text-on-surface">
                <AnimatedNumber target={value} />
              </h3>
            </div>

            {/* Ghost icon */}
            <Icon
              size={96}
              strokeWidth={0.5}
              className="absolute -right-4 -bottom-4 text-slate-200 opacity-40"
              aria-hidden="true"
            />
          </motion.article>
        );
      })}
    </motion.section>
  );
}

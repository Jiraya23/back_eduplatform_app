// ════════════════════════════════════════
// 📄 src/components/dashboard/RecentActivity.jsx
// ════════════════════════════════════════
'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MoreHorizontal, ChevronRight, ChevronDown } from 'lucide-react';
import { recentActivity } from '@/lib/mockData';

// ── Avatar ───────────────────────────────
const COLOR_MAP = {
  primary:   'bg-primary/10 text-primary',
  secondary: 'bg-secondary/10 text-secondary',
  tertiary:  'bg-tertiary/10 text-tertiary',
  slate:     'bg-slate-100 text-slate-500',
};

function UserAvatar({ user }) {
  if (user.avatar) {
    return (
      <Image
        src={user.avatar}
        alt={user.name}
        width={32}
        height={32}
        className="w-8 h-8 rounded-full object-cover shrink-0"
      />
    );
  }
  return (
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
        COLOR_MAP[user.color] || COLOR_MAP.slate
      }`}
    >
      {user.initials}
    </div>
  );
}

// ── RecentActivity ───────────────────────
export default function RecentActivity() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? recentActivity : recentActivity.slice(0, 5);

  return (
    <motion.section
      aria-label="Activité récente"
      className="bg-surface-container-lowest rounded-3xl overflow-hidden"
      style={{ boxShadow: '32px 0 64px -20px rgba(18,28,42,0.06)' }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {/* ── Header ── */}
      <div className="px-8 py-6 flex justify-between items-center"
        style={{ borderBottom: '1px solid rgba(188,203,185,0.15)' }}
      >
        <h3 className="text-lg font-bold font-headline text-on-surface">Recent Activity</h3>
        <button
          className="p-2 hover:bg-surface-container rounded-full transition-all"
          aria-label="Plus d'options"
        >
          <MoreHorizontal size={18} strokeWidth={1.5} className="text-outline" />
        </button>
      </div>

      {/* ── Table ── */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface-container-low text-slate-500 text-[10px] uppercase tracking-widest font-bold">
              <th scope="col" className="px-8 py-4">User</th>
              <th scope="col" className="px-8 py-4">Action</th>
              <th scope="col" className="px-8 py-4">Course</th>
              <th scope="col" className="px-8 py-4">Date</th>
              <th scope="col" className="px-8 py-4" aria-hidden="true" />
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-slate-50/50 transition-colors"
                style={{ borderTop: '1px solid rgba(188,203,185,0.1)' }}
              >
                <td className="px-8 py-4">
                  <div className="flex items-center gap-3">
                    <UserAvatar user={row.user} />
                    <span className="text-sm font-semibold text-on-surface">{row.user.name}</span>
                  </div>
                </td>
                <td className="px-8 py-4">
                  <span className="text-sm text-slate-600">{row.action}</span>
                </td>
                <td className="px-8 py-4">
                  <span className={`text-sm font-medium ${row.course === '—' ? 'text-slate-400' : 'text-on-surface'}`}>
                    {row.course}
                  </span>
                </td>
                <td className="px-8 py-4">
                  <time className="text-xs text-slate-500">{row.date}</time>
                </td>
                <td className="px-8 py-4 text-right">
                  <ChevronRight size={16} strokeWidth={1.5} className="text-outline inline-block" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Show more ── */}
      <div
        className="px-8 py-4 flex justify-center"
        style={{ background: '#eff4ff' }}
      >
        <button
          onClick={() => setShowAll((p) => !p)}
          className="text-xs font-bold text-slate-500 hover:text-primary transition-colors flex items-center gap-2"
        >
          {showAll ? 'Show Less' : 'Show More Activity'}
          <ChevronDown
            size={14}
            strokeWidth={2}
            className={`transition-transform ${showAll ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
    </motion.section>
  );
}

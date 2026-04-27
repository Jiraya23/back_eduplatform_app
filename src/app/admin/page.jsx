// ════════════════════════════════════════
// 📄 src/app/admin/page.jsx
// ════════════════════════════════════════
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Plus, HelpCircle } from 'lucide-react';
import StatsRow          from '@/components/dashboard/StatsRow';
import RegistrationChart from '@/components/dashboard/RegistrationChart';
import LatestCourses     from '@/components/dashboard/LatestCourses';
import RecentActivity    from '@/components/dashboard/RecentActivity';

// ── DashboardPage ────────────────────────
export default function DashboardPage() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* ── Page header ── */}
      <motion.header
        className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight text-on-surface"
            style={{ letterSpacing: '-0.02em' }}>
            Dashboard
          </h1>
          <p className="text-slate-500 mt-1 text-sm">{today}</p>
        </div>

        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-surface-container-high text-on-surface font-semibold rounded-xl text-sm transition-all hover:-translate-y-0.5 flex items-center gap-2">
            <HelpCircle size={16} strokeWidth={1.5} />
            Help Center
          </button>
          <Link
            href="/admin/formations/nouvelle"
            className="px-5 py-2.5 hero-gradient text-white font-bold rounded-xl text-sm transition-all hover:-translate-y-0.5 flex items-center gap-2"
            style={{ boxShadow: '0 16px 32px -8px rgba(0,110,47,0.25)' }}
          >
            <Plus size={16} strokeWidth={2} />
            Create New
          </Link>
        </div>
      </motion.header>

      {/* ── Stats row ── */}
      <StatsRow />

      {/* ── Middle: Chart + Latest courses ── */}
      <section
        aria-label="Tendances et dernières formations"
        className="grid grid-cols-1 lg:grid-cols-10 gap-8 mb-10"
      >
        <div className="lg:col-span-6">
          <RegistrationChart />
        </div>
        <div className="lg:col-span-4">
          <LatestCourses />
        </div>
      </section>

      {/* ── Recent activity ── */}
      <RecentActivity />

    </motion.div>
  );
}

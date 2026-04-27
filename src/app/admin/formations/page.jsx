// ════════════════════════════════════════
// 📄 src/app/admin/formations/page.jsx
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import FormationStatsRow    from '@/components/formations/FormationStatsRow';
import FormationSearchFilter from '@/components/formations/FormationSearchFilter';
import FormationTable        from '@/components/formations/FormationTable';
import { mockFormations }    from '@/lib/mockData';

// ── ManageCoursesPage ────────────────────
export default function ManageCoursesPage() {
  const [search, setSearch] = useState('');
  const [level,  setLevel]  = useState('');
  const [status, setStatus] = useState('');

  // ── Filtering ──
  const filtered = mockFormations.filter((f) => {
    const matchSearch = f.title.toLowerCase().includes(search.toLowerCase()) ||
                        f.category.toLowerCase().includes(search.toLowerCase());
    const matchLevel  = level  ? f.level.toLowerCase() === level  : true;
    const matchStatus = status ? f.status === status               : true;
    return matchSearch && matchLevel && matchStatus;
  });

  function handleReset() {
    setSearch('');
    setLevel('');
    setStatus('');
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* ── Page header ── */}
      <motion.header
        className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div>
          <h1
            className="text-4xl font-bold font-headline tracking-tight text-on-surface"
            style={{ letterSpacing: '-0.02em' }}
          >
            Manage Courses
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Design, organize, and monitor your educational curriculum.
          </p>
        </div>

        <Link
          href="/admin/formations/nouvelle"
          className="hero-gradient flex items-center gap-2 px-6 py-3.5 text-white font-bold rounded-xl transition-all hover:-translate-y-0.5 shrink-0"
          style={{ boxShadow: '0 16px 32px -8px rgba(0,110,47,0.25)' }}
        >
          <Plus size={18} strokeWidth={2} />
          Add New Course
        </Link>
      </motion.header>

      {/* ── Stats row ── */}
      <FormationStatsRow />

      {/* ── Search + Filters ── */}
      <FormationSearchFilter
        search={search}
        level={level}
        status={status}
        onSearch={setSearch}
        onLevel={setLevel}
        onStatus={setStatus}
        onReset={handleReset}
      />

      {/* ── Table ── */}
      <FormationTable formations={filtered} />

    </motion.div>
  );
}

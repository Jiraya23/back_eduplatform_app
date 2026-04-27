// ════════════════════════════════════════
// 📄 src/app/admin/formations/[id]/lecons/[leconId]/edit/page.jsx
// ════════════════════════════════════════
'use client';

import { useState, use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import LeconDetailsCard      from '@/components/lecons/LeconDetailsCard';
import VideoContentCard      from '@/components/lecons/VideoContentCard';
import LearningResourcesCard from '@/components/lecons/LearningResourcesCard';
import StudentPreviewPanel   from '@/components/lecons/StudentPreviewPanel';

// ── Mock leçon ───────────────────────────
const MOCK_LECON = {
  titre:       'Advanced Layout Systems',
  description: 'In this lesson, we explore the intricacies of editorial layout systems, focusing on whitespace, asymmetric grids, and tonal depth layering.',
  duree:       45,
  statut:      'published',
  videoUrl:    '',
  formation:   'Mastering UI Design',
};

// ── EditLeconPage ─────────────────────────
export default function EditLeconPage({ params }) {
  const { id: formationId, leconId } = use(params);

  const [form, setForm] = useState(MOCK_LECON);

  function onChange(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleDiscard() {
    setForm(MOCK_LECON);
  }

  function handlePublish() {
    console.log('Publish lesson', leconId, form);
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto"
    >
      {/* ── Page header ── */}
      <motion.div
        className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div>
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider flex-wrap"
            aria-label="Fil d'Ariane"
          >
            <Link href="/admin" className="hover:text-primary transition-colors">Admin</Link>
            <ChevronRight size={14} strokeWidth={2} />
            <Link href="/admin/formations" className="hover:text-primary transition-colors">Courses</Link>
            <ChevronRight size={14} strokeWidth={2} />
            <Link href={`/admin/formations/${formationId}/edit`} className="hover:text-primary transition-colors text-slate-500">
              {form.formation}
            </Link>
            <ChevronRight size={14} strokeWidth={2} />
            <span className="text-primary">Edit Lesson</span>
          </nav>

          <h1
            className="text-3xl font-bold font-headline text-on-surface"
            style={{ letterSpacing: '-0.02em' }}
          >
            {form.titre || 'Untitled Lesson'}
          </h1>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleDiscard}
            className="px-6 py-2.5 rounded-xl border-2 font-semibold text-tertiary hover:bg-tertiary hover:text-white transition-all active:scale-95"
            style={{ borderColor: 'var(--color-tertiary)' }}
          >
            Discard Changes
          </button>
          <button
            onClick={handlePublish}
            className="hero-gradient px-8 py-2.5 rounded-xl font-bold text-white hover:-translate-y-0.5 transition-all active:scale-95"
            style={{ boxShadow: '0 8px 24px -6px rgba(0,110,47,0.3)' }}
          >
            Publish Changes
          </button>
        </div>
      </motion.div>

      {/* ── Bento layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* ── Left col (2/3) ── */}
        <div className="lg:col-span-2 space-y-8">
          <LeconDetailsCard form={form} onChange={onChange} />
          <VideoContentCard form={form} onChange={onChange} />
          <LearningResourcesCard />
        </div>

        {/* ── Right col (1/3) ── */}
        <div className="lg:col-span-1">
          <StudentPreviewPanel form={form} />
        </div>
      </div>
    </motion.div>
  );
}

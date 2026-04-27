// ════════════════════════════════════════
// 📄 src/app/admin/formations/[id]/edit/page.jsx
// ════════════════════════════════════════
'use client';

import { useState, use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, Save } from 'lucide-react';
import CourseFoundationSection from '@/components/formations/CourseFoundationSection';
import CourseSidePanel         from '@/components/formations/CourseSidePanel';
import CurriculumBuilder       from '@/components/formations/CurriculumBuilder';
import { mockFormations }      from '@/lib/mockData';

// ── EditCoursePage ────────────────────────
export default function EditCoursePage({ params }) {
  const { id: courseId } = use(params);

  // Pré-remplissage depuis mockData (remplacé par un hook API plus tard)
  const existing = mockFormations.find((f) => String(f.id) === String(courseId));

  const [form, setForm] = useState({
    title:          existing?.title          ?? '',
    description:    existing?.description    ?? '',
    overview:       existing?.overview       ?? '',
    instructor:     existing?.instructor     ?? '',
    instructorRole: existing?.instructorRole ?? '',
    category:       existing?.category       ?? 'Agriculture',
    level:          existing?.level          ?? 'Beginner',
    price:          existing?.price          ?? '0',
    duration:       existing?.duration       ?? '',
    published:      existing?.status === 'published',
    featured:       existing?.featured       ?? false,
    coverFile:      null,
    coverPreview:   existing?.image          ?? null,
  });

  function onChange(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSaveDraft() {
    console.log('Save draft', courseId, form);
  }

  function handlePublish() {
    console.log('Publish / Update', courseId, form);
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
        className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div>
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-2" aria-label="Fil d'Ariane">
            <Link href="/admin/formations" className="hover:text-primary transition-colors">
              Courses
            </Link>
            <ChevronRight size={14} strokeWidth={2} />
            <span className="text-slate-600">Edit Course</span>
          </nav>
          <h1 className="text-3xl font-bold font-headline tracking-tight text-on-surface"
            style={{ letterSpacing: '-0.02em' }}>
            {form.title || 'Untitled Course'}
          </h1>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleSaveDraft}
            className="px-6 py-3 rounded-xl font-semibold border-2 text-on-surface hover:bg-surface-container transition-all"
            style={{ borderColor: 'rgba(188,203,185,0.6)' }}
          >
            Save Draft
          </button>
          <button
            onClick={handlePublish}
            className="hero-gradient px-8 py-3 rounded-xl font-semibold text-white transition-all hover:-translate-y-0.5"
            style={{ boxShadow: '0 8px 24px -6px rgba(0,110,47,0.3)' }}
          >
            Publish Course
          </button>
        </div>
      </motion.div>

      {/* ── Bento layout ── */}
      <div className="grid grid-cols-12 gap-8 mb-12">
        {/* Left col */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <CourseFoundationSection form={form} onChange={onChange} />
          <CurriculumBuilder formationId={courseId} />
        </div>
        {/* Right col */}
        <div className="col-span-12 lg:col-span-4">
          <div className="sticky top-24">
            <CourseSidePanel form={form} onChange={onChange} />
          </div>
        </div>
      </div>

      {/* ── Footer actions ── */}
      <motion.div
        className="flex justify-end items-center gap-4 pt-8"
        style={{ borderTop: '1px solid rgba(188,203,185,0.25)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={() => window.history.back()}
          className="px-6 py-3 rounded-xl font-semibold border-2 text-on-surface hover:bg-surface-container transition-all"
          style={{ borderColor: 'rgba(188,203,185,0.6)' }}
        >
          Discard Changes
        </button>
        <button
          onClick={handlePublish}
          className="hero-gradient flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-white transition-all hover:-translate-y-0.5"
          style={{ boxShadow: '0 12px 28px -8px rgba(0,110,47,0.35)' }}
        >
          <Save size={16} strokeWidth={2} />
          Finalize &amp; Update Course
        </button>
      </motion.div>
    </motion.div>
  );
}

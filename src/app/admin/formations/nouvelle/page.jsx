// ════════════════════════════════════════
// 📄 src/app/admin/formations/nouvelle/page.jsx
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, Save, Loader2 } from 'lucide-react';
import CourseFoundationSection from '@/components/formations/CourseFoundationSection';
import CourseSidePanel         from '@/components/formations/CourseSidePanel';
import CurriculumBuilder       from '@/components/formations/CurriculumBuilder';
import { useFormation }        from '@/hooks/useFormation';

// ── Default form state ────────────────────
const DEFAULT_FORM = {
  title:          '',
  description:    '',
  overview:       '',
  instructor:     '',
  instructorRole: '',
  category:       '',
  categoryId:     null,
  level:          'Beginner',
  price:          '0',
  duration:       '',
  published:      false,
  featured:       false,
  coverFile:      null,
  coverPreview:   null,
};

// ── CreateCoursePage ──────────────────────
export default function CreateCoursePage() {
  const [form, setForm] = useState(DEFAULT_FORM);
  const { save, saving, error } = useFormation();

  function onChange(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSaveDraft() {
    try {
      await save(form, false);
      alert('Brouillon sauvegardé avec succès !');
    } catch (err) {
      alert('Erreur : ' + err.message);
    }
  }

  async function handlePublish() {
    try {
      await save(form, true);
      alert('Cours publié avec succès !');
    } catch (err) {
      alert('Erreur : ' + err.message);
    }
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
            <span className="text-slate-600">New Course</span>
          </nav>
          <h1 className="text-3xl font-bold font-headline tracking-tight text-on-surface"
            style={{ letterSpacing: '-0.02em' }}>
            {form.title || 'Untitled Course'}
          </h1>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 shrink-0">
          {error && (
            <span className="text-red-500 text-sm mr-2">{error}</span>
          )}
          <button
            onClick={handleSaveDraft}
            disabled={saving}
            className="px-6 py-3 rounded-xl font-semibold border-2 text-on-surface hover:bg-surface-container transition-all disabled:opacity-50"
            style={{ borderColor: 'rgba(188,203,185,0.6)' }}
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Enregistrer Brouillon'}
          </button>
          <button
            onClick={handlePublish}
            disabled={saving}
            className="hero-gradient px-8 py-3 rounded-xl font-semibold text-white transition-all hover:-translate-y-0.5 disabled:opacity-50 flex items-center gap-2"
            style={{ boxShadow: '0 8px 24px -6px rgba(0,110,47,0.3)' }}
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            Publier le Cours
          </button>
        </div>
      </motion.div>

      {/* ── Bento layout ── */}
      <div className="grid grid-cols-12 gap-8 mb-12">
        {/* Left col */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <CourseFoundationSection form={form} onChange={onChange} />
          <CurriculumBuilder formationId={null} />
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
          onClick={() => setForm(DEFAULT_FORM)}
          disabled={saving}
          className="px-6 py-3 rounded-xl font-semibold border-2 text-on-surface hover:bg-surface-container transition-all disabled:opacity-50"
          style={{ borderColor: 'rgba(188,203,185,0.6)' }}
        >
          Annuler
        </button>
        <button
          onClick={handlePublish}
          disabled={saving}
          className="hero-gradient flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-white transition-all hover:-translate-y-0.5 disabled:opacity-50"
          style={{ boxShadow: '0 12px 28px -8px rgba(0,110,47,0.35)' }}
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save size={16} strokeWidth={2} />}
          Finaliser & Créer
        </button>
      </motion.div>
    </motion.div>
  );
}

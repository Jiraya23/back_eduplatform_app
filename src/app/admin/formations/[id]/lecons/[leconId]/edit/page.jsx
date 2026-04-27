// ════════════════════════════════════════
// 📄 src/app/admin/formations/[id]/lecons/[leconId]/edit/page.jsx
// ════════════════════════════════════════
'use client';

import { useState, use, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, Loader2, AlertCircle } from 'lucide-react';
import { useLecon } from '@/hooks/useLecon';
import { useFormation } from '@/hooks/useFormation';
import LeconDetailsCard      from '@/components/lecons/LeconDetailsCard';
import VideoContentCard      from '@/components/lecons/VideoContentCard';
import LearningResourcesCard from '@/components/lecons/LearningResourcesCard';
import StudentPreviewPanel   from '@/components/lecons/StudentPreviewPanel';

// ── EditLeconPage ─────────────────────────
export default function EditLeconPage({ params }) {
  const { id: formationId, leconId } = use(params);

  // Charger la leçon depuis l'API
  const { lecon, loading, saving, error, save, publish } = useLecon(leconId);

  // Charger la formation pour le breadcrumb
  const { formation } = useFormation(formationId);

  // État local du formulaire
  const [form, setForm] = useState({
    titre: '',
    description: '',
    duree: 0,
    statut: 'draft',
    videoUrl: '',
    contenu_texte: '',
  });

  // Synchroniser les données de l'API avec le formulaire
  useEffect(() => {
    if (lecon) {
      setForm({
        titre: lecon.titre || '',
        description: lecon.description || lecon.contenu_texte || '',
        duree: lecon.duree || 0,
        statut: lecon.status === 'published' ? 'published' : 'draft',
        videoUrl: lecon.video_url || lecon.videoUrl || '',
        contenu_texte: lecon.contenu_texte || '',
      });
    }
  }, [lecon]);

  function onChange(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleDiscard() {
    if (lecon) {
      setForm({
        titre: lecon.titre || '',
        description: lecon.description || lecon.contenu_texte || '',
        duree: lecon.duree || 0,
        statut: lecon.status === 'published' ? 'published' : 'draft',
        videoUrl: lecon.video_url || lecon.videoUrl || '',
        contenu_texte: lecon.contenu_texte || '',
      });
    }
  }

  async function handlePublish() {
    try {
      await save(form);
      alert('Leçon sauvegardée avec succès !');
    } catch (err) {
      alert('Erreur lors de la sauvegarde: ' + err.message);
    }
  }

  // ── Loading state ──
  if (loading) {
    return (
      <div className="max-w-6xl mx-auto flex items-center justify-center py-20">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  // ── Error state ──
  if (error) {
    return (
      <div className="max-w-6xl mx-auto py-20">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 flex items-center gap-4">
          <AlertCircle className="text-red-500" size={32} />
          <div>
            <h2 className="text-lg font-semibold text-red-700">Erreur de chargement</h2>
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </div>
    );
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
              {formation?.titre || 'Formation'}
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
            disabled={saving}
            className="px-6 py-2.5 rounded-xl border-2 font-semibold text-tertiary hover:bg-tertiary hover:text-white transition-all active:scale-95 disabled:opacity-50"
            style={{ borderColor: 'var(--color-tertiary)' }}
          >
            Discard Changes
          </button>
          <button
            onClick={handlePublish}
            disabled={saving}
            className="hero-gradient px-8 py-2.5 rounded-xl font-bold text-white hover:-translate-y-0.5 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
            style={{ boxShadow: '0 8px 24px -6px rgba(0,110,47,0.3)' }}
          >
            {saving && <Loader2 size={18} className="animate-spin" />}
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </motion.div>

      {/* ── Bento layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* ── Left col (2/3) ── */}
        <div className="lg:col-span-2 space-y-8">
          <LeconDetailsCard form={form} onChange={onChange} />
          <VideoContentCard form={form} onChange={onChange} />
          <LearningResourcesCard leconId={leconId} />
        </div>

        {/* ── Right col (1/3) ── */}
        <div className="lg:col-span-1">
          <StudentPreviewPanel form={form} ressources={lecon?.ressources || []} />
        </div>
      </div>
    </motion.div>
  );
}

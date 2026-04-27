// ════════════════════════════════════════
// 📄 src/components/formations/CurriculumBuilder.jsx
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusCircle, Loader2 } from 'lucide-react';
import ModuleRow from './ModuleRow';
import LessonEditor from './LessonEditor';
import { useCurriculum } from '@/hooks/useCurriculum';
import { updateLecon } from '@/lib/api/modules';

// ── CurriculumBuilder ─────────────────────
export default function CurriculumBuilder({ formationId }) {
  const {
    modules,
    loading,
    saving,
    error,
    addModule,
    removeModule,
    toggleModule,
    addLecon,
    removeLecon,
  } = useCurriculum(formationId);

  // État pour l'éditeur de leçon
  const [editingLesson, setEditingLesson] = useState(null);
  const [savingLesson, setSavingLesson] = useState(false);

  // ── Add module ──
  function handleAddModule() {
    addModule();
  }

  // ── Toggle module collapse ──
  function handleToggleModule(moduleId) {
    toggleModule(moduleId);
  }

  // ── Edit lesson ──
  const handleEditLesson = (lesson) => {
    setEditingLesson(lesson);
  };

  // ── Save lesson ──
  const handleSaveLesson = async (lessonData) => {
    if (!editingLesson?.id) return;
    
    setSavingLesson(true);
    try {
      await updateLecon(editingLesson.id, lessonData);
      setEditingLesson(null);
      // Recharger les modules pour voir les changements
      window.location.reload();
    } catch (err) {
      alert('Erreur: ' + err.message);
    } finally {
      setSavingLesson(false);
    }
  };

  if (loading) {
    return (
      <section className="space-y-5">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
          <span className="ml-2 text-slate-500">Chargement du curriculum...</span>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      {/* ── Header ── */}
      <div className="flex justify-between items-center px-1">
        <h3 className="text-lg font-bold font-headline text-on-surface flex items-center gap-2">
          <span className="w-2 h-6 bg-secondary-container rounded-full" aria-hidden="true" />
          Curriculum Builder
          {saving && <Loader2 className="w-4 h-4 animate-spin text-primary ml-2" />}
        </h3>
        {error && <span className="text-red-500 text-sm">{error}</span>}
        <button
          onClick={handleAddModule}
          disabled={saving}
          className="flex items-center gap-1.5 text-primary font-bold text-sm hover:underline transition-all disabled:opacity-50"
          aria-label="Ajouter un nouveau module"
        >
          <PlusCircle size={18} strokeWidth={2} />
          Ajouter un Module
        </button>
      </div>

      {/* ── Module list ── */}
      <AnimatePresence mode="popLayout">
        {modules.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <p>Aucun module. Cliquez sur "Ajouter un Module" pour commencer.</p>
          </div>
        ) : (
          modules.map((module) => (
            <ModuleRow
              key={module.id}
              module={module}
              formationId={formationId ?? 'new'}
              collapsed={module.collapsed}
              onToggle={() => handleToggleModule(module.id)}
              onDelete={removeModule}
              onAddLecon={addLecon}
              onDeleteLecon={removeLecon}
            />
          ))
        )}
      </AnimatePresence>
    </section>
  );
}

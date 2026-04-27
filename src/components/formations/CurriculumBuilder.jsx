// ════════════════════════════════════════
// 📄 src/components/formations/CurriculumBuilder.jsx
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusCircle } from 'lucide-react';
import ModuleRow from './ModuleRow';

// ── Mock initial modules ──────────────────
const INIT_MODULES = [
  {
    id: 1,
    titre: 'Module 1: Foundation of Agribusiness',
    collapsed: false,
    lecons: [
      { id: 1, titre: 'Introduction to the Cameroonian Market',   type: 'video' },
      { id: 2, titre: 'Agro-Ecological Zones & Crop Selection',   type: 'text' },
    ],
  },
  {
    id: 2,
    titre: 'Module 2: Sustainable Farming Techniques',
    collapsed: true,
    lecons: [],
  },
];

let nextModuleId = 3;
let nextLeconId  = 10;

// ── CurriculumBuilder ─────────────────────
export default function CurriculumBuilder({ formationId }) {
  const [modules, setModules] = useState(INIT_MODULES);

  // ── Add module ──
  function addModule() {
    setModules((prev) => [
      ...prev,
      {
        id: nextModuleId++,
        titre: `Module ${prev.length + 1}: New Module`,
        collapsed: false,
        lecons: [],
      },
    ]);
  }

  // ── Delete module ──
  function deleteModule(moduleId) {
    setModules((prev) => prev.filter((m) => m.id !== moduleId));
  }

  // ── Add leçon ──
  function addLecon(moduleId) {
    setModules((prev) =>
      prev.map((m) =>
        m.id === moduleId
          ? {
              ...m,
              lecons: [
                ...m.lecons,
                { id: nextLeconId++, titre: 'New Lesson', type: 'text' },
              ],
            }
          : m
      )
    );
  }

  // ── Delete leçon ──
  function deleteLecon(moduleId, leconId) {
    setModules((prev) =>
      prev.map((m) =>
        m.id === moduleId
          ? { ...m, lecons: m.lecons.filter((l) => l.id !== leconId) }
          : m
      )
    );
  }

  return (
    <section className="space-y-5">
      {/* ── Header ── */}
      <div className="flex justify-between items-center px-1">
        <h3 className="text-lg font-bold font-headline text-on-surface flex items-center gap-2">
          <span className="w-2 h-6 bg-secondary-container rounded-full" aria-hidden="true" />
          Curriculum Builder
        </h3>
        <button
          onClick={addModule}
          className="flex items-center gap-1.5 text-primary font-bold text-sm hover:underline transition-all"
          aria-label="Ajouter un nouveau module"
        >
          <PlusCircle size={18} strokeWidth={2} />
          Add New Module
        </button>
      </div>

      {/* ── Module list ── */}
      <AnimatePresence mode="popLayout">
        {modules.map((module) => (
          <ModuleRow
            key={module.id}
            module={module}
            formationId={formationId ?? 'new'}
            collapsed={module.collapsed}
            onDelete={deleteModule}
            onAddLecon={addLecon}
            onDeleteLecon={deleteLecon}
          />
        ))}
      </AnimatePresence>
    </section>
  );
}

// ════════════════════════════════════════
// 📄 src/components/formations/ModuleRow.jsx
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GripVertical, Plus, Trash2, ChevronDown } from 'lucide-react';
import LeconRow from './LeconRow';

// ── ModuleRow ─────────────────────────────
export default function ModuleRow({ module, formationId, onDelete, onAddLecon, onDeleteLecon, onToggle, collapsed = false }) {
  const [localOpen, setLocalOpen] = useState(!collapsed);
  const isControlled = onToggle !== undefined;
  const open = isControlled ? !collapsed : localOpen;
  const hasLecons = module.lecons?.length > 0;

  const handleToggle = () => {
    if (isControlled) {
      onToggle();
    } else {
      setLocalOpen(!localOpen);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className={`bg-surface-container-lowest rounded-2xl overflow-hidden ${
        collapsed ? 'border-2 border-dashed border-slate-100 opacity-80' : ''
      }`}
      style={!collapsed ? { boxShadow: '0 4px 24px -8px rgba(18,28,42,0.08)' } : {}}
    >
      {/* ── Module header ── */}
      <div
        className={`flex items-center gap-4 p-5 ${
          !collapsed ? 'bg-surface-container-low/50' : ''
        }`}
      >
        <GripVertical
          size={18}
          strokeWidth={1.5}
          className="text-slate-300 cursor-grab active:cursor-grabbing shrink-0"
        />

        {collapsed ? (
          <span className="flex-1 font-bold text-slate-400 text-sm">{module.titre}</span>
        ) : (
          <input
            type="text"
            defaultValue={module.titre}
            className="flex-1 bg-transparent font-bold text-on-surface text-sm p-0 border-none outline-none focus:ring-0"
            aria-label="Titre du module"
          />
        )}

        <div className="flex items-center gap-1 shrink-0">
          {!collapsed && (
            <button
              onClick={() => onAddLecon?.(module.id)}
              className="flex items-center gap-1 px-3 py-1.5 text-primary hover:bg-primary/10 rounded-lg text-xs font-bold transition-all"
              aria-label="Ajouter une leçon"
            >
              <Plus size={14} strokeWidth={2} />
              Lesson
            </button>
          )}
          <button
            onClick={() => onDelete?.(module.id)}
            className="p-2 text-slate-400 hover:text-tertiary transition-colors rounded-lg"
            aria-label={`Supprimer le module ${module.titre}`}
          >
            <Trash2 size={16} strokeWidth={1.5} />
          </button>
          {!collapsed && (
            <button
              onClick={handleToggle}
              className="p-2 text-slate-400 hover:text-primary transition-colors rounded-lg"
              aria-label={open ? 'Réduire' : 'Développer'}
              aria-expanded={open}
            >
              <ChevronDown
                size={16}
                strokeWidth={2}
                className={`transition-transform ${open ? 'rotate-180' : ''}`}
              />
            </button>
          )}
        </div>
      </div>

      {/* ── Leçons list ── */}
      <AnimatePresence initial={false}>
        {!collapsed && open && (
          <motion.div
            key="lecons"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden bg-white"
          >
            <div className="p-3 space-y-1">
              {hasLecons ? (
                module.lecons.map((lecon) => (
                  <LeconRow
                    key={lecon.id}
                    lecon={lecon}
                    formationId={formationId}
                    onDelete={(id) => onDeleteLecon?.(module.id, id)}
                  />
                ))
              ) : (
                <p className="text-xs text-center text-slate-400 py-4">
                  No lessons yet — click "+ Lesson" to add one.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

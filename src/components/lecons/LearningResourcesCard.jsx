// ════════════════════════════════════════
// 📄 src/components/lecons/LearningResourcesCard.jsx
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Paperclip, Plus, FileText, LayoutGrid, Trash2 } from 'lucide-react';

const ICON_MAP = {
  pdf:   { Icon: FileText,   color: 'text-primary' },
  figma: { Icon: LayoutGrid, color: 'text-secondary' },
};

function getFileIcon(type) {
  return ICON_MAP[type] || ICON_MAP.pdf;
}

const MOCK_RESOURCES = [
  { id: 1, name: 'Lesson_Handout.pdf',      meta: 'PDF Document • 4.2 MB', type: 'pdf'   },
  { id: 2, name: 'Grid_System_Presets.fig', meta: 'Figma File • 12.8 MB',  type: 'figma' },
];

export default function LearningResourcesCard() {
  const [resources, setResources] = useState(MOCK_RESOURCES);

  function removeResource(id) {
    setResources((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <motion.section
      className="bg-surface-container-lowest rounded-2xl p-8"
      style={{ boxShadow: '0 4px 24px -8px rgba(18,28,42,0.08)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 0.2 }}
    >
      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="p-2 bg-tertiary/10 text-tertiary rounded-xl">
            <Paperclip size={20} strokeWidth={1.5} />
          </span>
          <h2 className="text-lg font-semibold font-headline text-on-surface">Learning Resources</h2>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 text-primary font-bold text-sm hover:underline decoration-2 underline-offset-4"
        >
          <Plus size={16} strokeWidth={2.5} />
          Add Resource
        </button>
      </div>

      {/* ── Resource list ── */}
      <div className="space-y-3">
        <AnimatePresence>
          {resources.map((res) => {
            const { Icon, color } = getFileIcon(res.type);
            return (
              <motion.div
                key={res.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl group hover:bg-white transition-all"
                style={{ boxShadow: undefined }}
                whileHover={{ boxShadow: '0 4px 16px -4px rgba(18,28,42,0.10)' }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Icon size={18} strokeWidth={1.5} className={color} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface">{res.name}</p>
                    <p className="text-[10px] text-slate-400 font-medium uppercase">{res.meta}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeResource(res.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-tertiary transition-all"
                  aria-label={`Supprimer ${res.name}`}
                >
                  <Trash2 size={16} strokeWidth={1.5} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {resources.length === 0 && (
          <p className="text-sm text-slate-400 text-center py-6">
            Aucune ressource attachée.
          </p>
        )}
      </div>
    </motion.section>
  );
}

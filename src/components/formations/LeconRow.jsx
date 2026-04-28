// ════════════════════════════════════════
// 📄 src/components/formations/LeconRow.jsx
// ════════════════════════════════════════
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { GripHorizontal, PlayCircle, FileText, Pencil, Trash2 } from 'lucide-react';

// ── LeconRow ──────────────────────────────
export default function LeconRow({ lecon, formationId, onDelete, onEdit }) {
  const hasVideo = lecon?.url_video;
  const Icon = hasVideo ? PlayCircle : FileText;
  const iconColor = hasVideo ? 'text-primary' : 'text-slate-400';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      className="group/lesson flex items-center justify-between p-3 rounded-xl hover:bg-surface-container-low transition-all"
      style={{ borderLeft: '4px solid transparent' }}
      onMouseEnter={(e) => { e.currentTarget.style.borderLeftColor = 'rgba(34,197,94,0.4)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderLeftColor = 'transparent'; }}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <GripHorizontal
          size={14}
          strokeWidth={1.5}
          className="text-slate-300 cursor-grab active:cursor-grabbing shrink-0"
        />
        <Icon size={18} strokeWidth={1.5} className={`${iconColor} shrink-0`} />
        <span className="text-sm font-medium text-slate-700">{lecon.titre}</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-40 group-hover/lesson:opacity-100 transition-opacity">
        {formationId && formationId !== 'new' ? (
          <Link
            href={`/admin/formations/${formationId}/lecons/${lecon.id}/edit`}
            className="p-1.5 text-slate-400 hover:text-primary transition-colors rounded-lg hover:bg-white"
            aria-label={`Modifier la leçon ${lecon.titre}`}
          >
            <Pencil size={15} strokeWidth={1.5} />
          </Link>
        ) : (
          <span
            className="p-1.5 text-slate-200 rounded-lg cursor-not-allowed"
            title="Enregistrez la formation d'abord"
          >
            <Pencil size={15} strokeWidth={1.5} />
          </span>
        )}
        <button
          onClick={() => onDelete?.(lecon.id)}
          className="p-1.5 text-slate-400 hover:text-tertiary transition-colors rounded-lg hover:bg-white"
          aria-label={`Supprimer la leçon ${lecon.titre}`}
        >
          <Trash2 size={15} strokeWidth={1.5} />
        </button>
      </div>
    </motion.div>
  );
}

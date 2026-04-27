// ════════════════════════════════════════
// 📄 src/components/lecons/LeconDetailsCard.jsx
// ════════════════════════════════════════
'use client';

import { motion } from 'framer-motion';
import { FileEdit } from 'lucide-react';

export default function LeconDetailsCard({ form, onChange }) {
  return (
    <motion.section
      className="bg-surface-container-lowest rounded-2xl p-8"
      style={{ boxShadow: '0 4px 24px -8px rgba(18,28,42,0.08)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* ── Header ── */}
      <div className="flex items-center gap-3 mb-6">
        <span className="p-2 bg-primary/10 text-primary rounded-xl">
          <FileEdit size={20} strokeWidth={1.5} />
        </span>
        <h2 className="text-lg font-semibold font-headline text-on-surface">Lesson Details</h2>
      </div>

      <div className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Lesson Title
          </label>
          <input
            type="text"
            value={form.titre}
            onChange={(e) => onChange('titre', e.target.value)}
            className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-on-surface font-medium border-b-2 border-transparent focus:border-primary focus:outline-none transition-all"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Description
          </label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => onChange('description', e.target.value)}
            className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-slate-600 leading-relaxed border-b-2 border-transparent focus:border-primary focus:outline-none transition-all resize-none"
          />
        </div>

        {/* Duration + Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Duration */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Duration (Minutes)
            </label>
            <div className="relative">
              <input
                type="number"
                value={form.duree}
                onChange={(e) => onChange('duree', e.target.value)}
                className="w-full bg-surface-container-low rounded-xl pl-4 pr-14 py-3 text-on-surface border-b-2 border-transparent focus:border-primary focus:outline-none transition-all"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold uppercase">
                Min
              </span>
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Status
            </label>
            <select
              value={form.statut}
              onChange={(e) => onChange('statut', e.target.value)}
              className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-on-surface border-b-2 border-transparent focus:border-primary focus:outline-none transition-all appearance-none cursor-pointer"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

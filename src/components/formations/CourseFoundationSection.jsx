// ════════════════════════════════════════
// 📄 src/components/formations/CourseFoundationSection.jsx
// ════════════════════════════════════════
'use client';

import { Bold, Italic, List, Link2, Image } from 'lucide-react';
import { motion } from 'framer-motion';

// ── RichToolbar ───────────────────────────
function RichToolbar() {
  const tools = [
    { icon: Bold,   label: 'Gras' },
    { icon: Italic, label: 'Italique' },
    { icon: List,   label: 'Liste' },
    { icon: Link2,  label: 'Lien' },
    { icon: Image,  label: 'Image' },
  ];
  return (
    <div className="flex items-center gap-1 p-2 bg-surface-container"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.5)' }}
    >
      {tools.map(({ icon: Icon, label }, i) => (
        <div key={label} className="contents">
          {i === 4 && (
            <div className="h-4 w-px bg-slate-300 mx-1" aria-hidden="true" />
          )}
          <button
            type="button"
            className="p-2 hover:bg-white rounded-lg text-slate-600 transition-colors"
            aria-label={label}
          >
            <Icon size={14} strokeWidth={2} />
          </button>
        </div>
      ))}
    </div>
  );
}

// ── CourseFoundationSection ───────────────
export default function CourseFoundationSection({ form, onChange }) {
  return (
    <motion.section
      className="bg-surface-container-lowest rounded-2xl p-8"
      style={{ boxShadow: '32px 0 64px -20px rgba(12,28,42,0.06)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* ── Section title ── */}
      <h3 className="text-lg font-bold font-headline text-on-surface mb-6 flex items-center gap-2">
        <span className="w-2 h-6 bg-primary rounded-full" aria-hidden="true" />
        Course Foundation
      </h3>

      <div className="space-y-6">

        {/* ── Course title ── */}
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wider">
            Course Title
          </label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => onChange('title', e.target.value)}
            placeholder="Enter course title..."
            className="w-full bg-surface-container-low rounded-xl p-4 text-xl font-semibold text-on-surface outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all border-none"
            aria-label="Titre du cours"
          />
        </div>

        {/* ── Short description ── */}
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wider">
            Short Description
          </label>
          <textarea
            value={form.description}
            onChange={(e) => onChange('description', e.target.value)}
            rows={2}
            placeholder="Brief description of this course..."
            className="w-full bg-surface-container-low rounded-xl p-4 text-sm text-on-surface outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all border-none resize-none"
            aria-label="Description courte"
          />
        </div>

        {/* ── Rich text overview ── */}
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wider">
            Detailed Curriculum Overview (Rich Text)
          </label>
          <div className="bg-surface-container-low rounded-xl overflow-hidden">
            <RichToolbar />
            <textarea
              value={form.overview}
              onChange={(e) => onChange('overview', e.target.value)}
              rows={6}
              placeholder="Describe the full curriculum in detail..."
              className="w-full bg-transparent p-4 text-sm text-on-surface outline-none focus:ring-0 border-none resize-none"
              aria-label="Contenu détaillé du curriculum"
            />
          </div>
        </div>

      </div>
    </motion.section>
  );
}

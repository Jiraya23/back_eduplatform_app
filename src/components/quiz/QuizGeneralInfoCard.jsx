// ════════════════════════════════════════
// 📄 src/components/quiz/QuizGeneralInfoCard.jsx
// ════════════════════════════════════════
'use client';

import { motion } from 'framer-motion';
import { Zap, LayoutGrid } from 'lucide-react';

export default function QuizGeneralInfoCard({ form, onChange, questionCount }) {
  return (
    <motion.section
      className="mb-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* ── Left: title + score slider ── */}
        <div
          className="md:col-span-2 bg-surface-container-lowest rounded-2xl p-8"
          style={{ boxShadow: '0 2px 12px -4px rgba(18,28,42,0.08)' }}
        >
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
            Quiz Title
          </label>
          <input
            type="text"
            value={form.titre}
            onChange={(e) => onChange('titre', e.target.value)}
            className="w-full text-xl font-semibold bg-surface-container-low rounded-xl px-4 py-3 border-b-2 border-transparent focus:border-primary focus:outline-none transition-all text-on-surface"
          />

          {/* Minimum score */}
          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Minimum Success Score
              </label>
              <span className="text-primary font-bold text-lg">{form.minScore}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={form.minScore}
              onChange={(e) => onChange('minScore', Number(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer accent-primary bg-surface-container-highest"
            />
          </div>
        </div>

        {/* ── Right: stats card ── */}
        <motion.div
          className="bg-primary text-white rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between"
          style={{ boxShadow: '0 12px 32px -8px rgba(0,110,47,0.35)' }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
        >
          {/* Abstract mask */}
          <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
            <LayoutGrid size={160} strokeWidth={0.5} />
          </div>

          <div className="relative z-10">
            <Zap size={36} strokeWidth={0} fill="currentColor" className="mb-4" />
            <h3 className="text-lg font-bold font-headline leading-tight mb-2">Quiz Statistics</h3>
            <p className="text-white/70 text-sm">
              Estimated completion time: {Math.max(1, questionCount)} mins
            </p>
          </div>

          <div className="relative z-10 text-3xl font-bold font-headline">
            {questionCount} Question{questionCount !== 1 ? 's' : ''}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

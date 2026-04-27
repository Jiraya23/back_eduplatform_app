// ════════════════════════════════════════
// 📄 src/components/quiz/QuizFooterBar.jsx
// ════════════════════════════════════════
'use client';

import { motion } from 'framer-motion';

export default function QuizFooterBar({ onSave, onPreview, saving = false }) {
  return (
    <motion.footer
      className="mt-auto p-8 bg-white/30"
      style={{ borderTop: '1px solid rgba(241,245,249,0.8)' }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* Save progress indicator */}
        <div className="flex items-center gap-4">
          <div className="w-48 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              animate={{ width: saving ? '100%' : '25%' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {saving ? 'Saving...' : 'Saving changes...'}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={onPreview}
            className="px-6 py-2 rounded-xl text-slate-500 font-bold text-sm hover:bg-slate-100 transition-all"
          >
            Preview Mode
          </button>
          <button
            type="button"
            onClick={onSave}
            className="hero-gradient px-8 py-2.5 rounded-xl text-white font-bold text-sm hover:-translate-y-0.5 transition-all active:scale-95"
            style={{ boxShadow: '0 8px 24px -6px rgba(0,110,47,0.3)' }}
          >
            Save Quiz
          </button>
        </div>
      </div>
    </motion.footer>
  );
}

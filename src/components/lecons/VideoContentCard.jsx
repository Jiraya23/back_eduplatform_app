// ════════════════════════════════════════
// 📄 src/components/lecons/VideoContentCard.jsx
// ════════════════════════════════════════
'use client';

import { motion } from 'framer-motion';
import { Clapperboard, UploadCloud, Link2, CheckCircle } from 'lucide-react';

export default function VideoContentCard({ form, onChange }) {
  return (
    <motion.section
      className="bg-surface-container-lowest rounded-2xl p-8"
      style={{ boxShadow: '0 4px 24px -8px rgba(18,28,42,0.08)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
    >
      {/* ── Header ── */}
      <div className="flex items-center gap-3 mb-6">
        <span className="p-2 bg-secondary/10 text-secondary rounded-xl">
          <Clapperboard size={20} strokeWidth={1.5} />
        </span>
        <h2 className="text-lg font-semibold font-headline text-on-surface">Video Content</h2>
      </div>

      <div className="space-y-6">
        {/* Upload zone */}
        <div
          className="border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-emerald-50/30 transition-colors"
          style={{ borderColor: 'rgba(188,203,185,0.4)', background: 'rgba(248,249,255,0.5)' }}
        >
          <div className="w-16 h-16 bg-white shadow-md rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <UploadCloud size={28} strokeWidth={1.5} className="text-primary" />
          </div>
          <p className="text-sm font-bold text-on-surface mb-1">Click to upload lesson video</p>
          <p className="text-xs text-slate-400">MP4 format (Max 2GB). Recommended 1080p.</p>
        </div>

        {/* OR divider */}
        <div className="flex items-center gap-4 py-2">
          <div className="flex-1 h-px bg-outline-variant/20" />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">OR</span>
          <div className="flex-1 h-px bg-outline-variant/20" />
        </div>

        {/* External URL */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            External Video URL
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Link2 size={16} strokeWidth={1.5} />
              </span>
              <input
                type="url"
                value={form.videoUrl}
                onChange={(e) => onChange('videoUrl', e.target.value)}
                placeholder="https://vimeo.com/..."
                className="w-full bg-surface-container-low rounded-xl pl-11 pr-4 py-3 text-on-surface border-b-2 border-transparent focus:border-primary focus:outline-none transition-all"
              />
            </div>
            <button
              type="button"
              className="px-4 bg-surface-container text-slate-600 rounded-xl hover:bg-surface-container-high transition-all"
              aria-label="Valider l'URL"
            >
              <CheckCircle size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

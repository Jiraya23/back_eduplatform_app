// ════════════════════════════════════════
// 📄 src/components/lecons/StudentPreviewPanel.jsx
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Play, Clock, ArrowRight, HelpCircle, FileText, ExternalLink, Paperclip } from 'lucide-react';

const MOCK_STUDENTS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCQqOD5iMysZ9scOPMfLr5T3c6KlQYVMTG-3OUYwWyRbDa8BJsbYeuGvlo-uPrmT-bwZX6m7oBZZpK5fbs9I7Pef2Y5Jz9o2eGcKxXiD98qcDzTTmSuma1EIFRplZUgv7JCGwTKFveCRAgu694YeMt-StwUc2iCIvqXwSsTCtejaNWtab0sLARcGqGGs3F1rTSdw9gzGSd1Eroxr1gyp1Wy6vow7VybVosMqAv1Jzyamuyy5o2HPEUXOtudGTd429AaIlpXOiReHRg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDjr4gtuHRjk0a_M8EFDq0O_AZRudg1NxQhDWOATFeuHtYIdjr5CNH3BtIFU9kPeSuaFHKja8Pf0mR5XE7gwHLwh_feNgaN2qJXZqlk6FnydrG1vAjYhcZhRg_9MBgiROxvhUd4zIJQL_EfSln7cJI83NnXmYtCVGRV4EOxrbs6aqmXJ1c6TH_satvghrTKLLPvm3vUXUMHfUY5kb2rOtm7rLHqGuKHE6NBqsMiJEirGUM2Gc5sPMRkLUM4oLmtP-riaSWBHxyQZG0',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBOORs_4rxY3o_kaUkWnQ2sl-6pXs20P_epZR2M_fVSq9BCGuYU3GdZDFvSZsfdyzR1y6K7BAbe6Q941LhA1HzmIVtmUuGmeTicFAKvBMNSJal_XCX61B1MqvEo5-RgHsbRu1N41IVy77NsU7vOrIc1f6F3IeX7bme19NypKvgsK_aoBnpAXZKFC0qYUN-LnYnWq_zo29YJsbxnQfvmwQposc4odHC_wbmEAEYWLnKui0djhBE5CULta2inPNXiKRrydWHo5RHA-oI',
];

export default function StudentPreviewPanel({ form, ressources = [] }) {
  const isPublished = form.statut === 'published';
  const hasVideo = !!form.videoUrl;
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="space-y-6 lg:sticky lg:top-28">
      {/* Label */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest px-2">
        <Eye size={14} strokeWidth={2} />
        Student Preview
      </div>

      {/* Preview card */}
      <motion.div
        className="bg-surface-container-lowest rounded-3xl overflow-hidden border-4 border-white"
        style={{ boxShadow: '0 24px 48px -12px rgba(18,28,42,0.18)' }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.15 }}
      >
        {/* Video section */}
        {hasVideo ? (
          <div className="relative aspect-video bg-slate-900 overflow-hidden">
            {showVideo ? (
              <video
                src={form.videoUrl}
                controls
                autoPlay
                className="w-full h-full"
                onError={() => setShowVideo(false)}
              />
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 opacity-80" />
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  onClick={() => setShowVideo(true)}
                  className="absolute inset-0 m-auto w-16 h-16 bg-primary/90 text-white rounded-full flex items-center justify-center backdrop-blur-md z-10"
                  aria-label="Lire la vidéo"
                >
                  <Play size={28} strokeWidth={0} fill="currentColor" className="ml-1" />
                </motion.button>
                <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                  Vidéo
                </div>
                <p className="absolute bottom-4 left-4 right-4 text-xs text-slate-400 text-center truncate px-4">
                  {form.videoUrl.split('/').pop()}
                </p>
              </>
            )}
          </div>
        ) : (
          /* Video placeholder si pas de vidéo */
          <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 opacity-80" />
            <div className="text-center z-10">
              <Play size={32} strokeWidth={1.5} className="text-slate-600 mx-auto mb-2" />
              <p className="text-xs text-slate-500">Aucune vidéo</p>
            </div>
            <div className="absolute top-4 right-4 bg-slate-700 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
              Preview
            </div>
          </div>
        )}

        {/* Preview content */}
        <div className="p-8">
          <div className="flex items-center justify-between mb-4">
            <span
              className={`px-3 py-1 text-[10px] font-extrabold rounded-lg uppercase tracking-wide ${
                isPublished
                  ? 'bg-primary-container text-on-primary-container'
                  : 'bg-surface-container text-slate-500'
              }`}
            >
              {isPublished ? 'Published' : 'Draft'}
            </span>
            <div className="flex items-center gap-1.5 text-slate-500">
              <Clock size={14} strokeWidth={1.5} />
              <span className="text-xs font-bold">{form.duree || 0}m</span>
            </div>
          </div>

          <h3 className="text-xl font-bold font-headline text-on-surface mb-3 leading-tight">
            {form.titre || 'Untitled Lesson'}
          </h3>
          <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
            {form.description || 'Aucune description renseignée.'}
          </p>

          {/* Ressources attachées */}
          {ressources && ressources.length > 0 && (
            <div className="mt-6 pt-4" style={{ borderTop: '1px solid rgba(188,203,185,0.15)' }}>
              <div className="flex items-center gap-2 mb-3">
                <Paperclip size={14} className="text-slate-400" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Ressources ({ressources.length})
                </span>
              </div>
              <div className="space-y-2">
                {ressources.slice(0, 3).map((res) => (
                  <a
                    key={res.id}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-2 bg-surface-container rounded-lg hover:bg-white transition-colors group"
                  >
                    <FileText size={16} className="text-primary group-hover:text-secondary" />
                    <span className="text-xs text-slate-600 truncate flex-1">{res.nom}</span>
                    <ExternalLink size={12} className="text-slate-400 opacity-0 group-hover:opacity-100" />
                  </a>
                ))}
                {ressources.length > 3 && (
                  <p className="text-xs text-slate-400 text-center">
                    +{ressources.length - 3} autre(s)
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Students enrolled */}
          <div className="mt-8 pt-6" style={{ borderTop: '1px solid rgba(188,203,185,0.15)' }}>
            <div className="flex -space-x-2">
              {MOCK_STUDENTS.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={src}
                  alt="Student"
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
              ))}
              <div className="w-8 h-8 rounded-full bg-emerald-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-primary">
                +42
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 font-medium">
              Students enrolled in this lesson
            </p>
          </div>
        </div>
      </motion.div>

      {/* Help card */}
      <motion.div
        className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 text-white relative overflow-hidden group"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.25 }}
      >
        <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:rotate-12 transition-transform duration-500">
          <HelpCircle size={120} strokeWidth={0.5} />
        </div>
        <h4 className="text-sm font-bold mb-2">Need assistance?</h4>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          Our content specialist team is available 24/7 to help you structure your curriculum.
        </p>
        <button
          type="button"
          className="text-xs font-bold flex items-center gap-2 hover:gap-3 transition-all text-primary-container"
        >
          Contact Support <ArrowRight size={14} strokeWidth={2} />
        </button>
      </motion.div>
    </div>
  );
}

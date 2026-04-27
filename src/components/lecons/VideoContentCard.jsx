// ════════════════════════════════════════
// 📄 src/components/lecons/VideoContentCard.jsx
// ════════════════════════════════════════
'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, UploadCloud, Link2, CheckCircle, Loader2, X, Play, ExternalLink } from 'lucide-react';
import { uploadFile } from '@/lib/api/upload';

export default function VideoContentCard({ form, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleFileSelect = async (file) => {
    if (!file) return;

    // Vérifier le type de fichier
    if (!file.type.startsWith('video/')) {
      alert('Veuillez sélectionner un fichier vidéo (MP4, WebM, etc.)');
      return;
    }

    // Vérifier la taille (max 200MB)
    if (file.size > 200 * 1024 * 1024) {
      alert('Le fichier est trop grand. Taille maximum : 200MB');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      const result = await uploadFile(file, 'video');
      onChange('videoUrl', result.url);
      alert('Vidéo uploadée avec succès !');
    } catch (err) {
      alert('Erreur lors de l\'upload : ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const clearVideo = () => {
    onChange('videoUrl', '');
  };

  // Si une vidéo est déjà uploadée
  if (form.videoUrl) {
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

        <div className="space-y-4">
          {/* Video Preview */}
          <div className="relative bg-slate-900 rounded-xl overflow-hidden aspect-video">
            <video
              src={form.videoUrl}
              controls
              className="w-full h-full"
              poster="/video-placeholder.jpg"
            />
          </div>

          {/* Video Info & Actions */}
          <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
            <div className="flex items-center gap-3">
              <Play size={18} className="text-primary" />
              <div>
                <p className="text-sm font-medium text-on-surface truncate max-w-[300px]">
                  {form.videoUrl.split('/').pop()}
                </p>
                <p className="text-xs text-slate-400">Vidéo uploadée</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={form.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-400 hover:text-primary transition-colors"
                title="Ouvrir dans un nouvel onglet"
              >
                <ExternalLink size={18} />
              </a>
              <button
                onClick={() => inputRef.current?.click()}
                disabled={uploading}
                className="px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
              >
                Remplacer
              </button>
              <button
                onClick={clearVideo}
                className="p-2 text-slate-400 hover:text-tertiary transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="video/*"
          onChange={handleChange}
          className="hidden"
        />
      </motion.section>
    );
  }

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
          onClick={() => !uploading && inputRef.current?.click()}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center group cursor-pointer transition-colors ${
            dragActive ? 'border-primary bg-emerald-50/50' : 'hover:bg-emerald-50/30'
          }`}
          style={{ borderColor: dragActive ? 'var(--color-primary)' : 'rgba(188,203,185,0.4)', background: dragActive ? 'rgba(34,197,94,0.1)' : 'rgba(248,249,255,0.5)' }}
        >
          {uploading ? (
            <>
              <Loader2 size={28} className="animate-spin text-primary mb-4" />
              <p className="text-sm font-bold text-on-surface mb-1">Upload en cours...</p>
              <p className="text-xs text-slate-400">Veuillez patienter</p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 bg-white shadow-md rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <UploadCloud size={28} strokeWidth={1.5} className="text-primary" />
              </div>
              <p className="text-sm font-bold text-on-surface mb-1">
                Glissez-déposez ou cliquez pour uploader
              </p>
              <p className="text-xs text-slate-400">MP4, WebM, MOV (Max 200MB)</p>
            </>
          )}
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
            URL de la vidéo (YouTube, Vimeo, etc.)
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
                placeholder="https://..."
                className="w-full bg-surface-container-low rounded-xl pl-11 pr-4 py-3 text-on-surface border-b-2 border-transparent focus:border-primary focus:outline-none transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        onChange={handleChange}
        className="hidden"
      />
    </motion.section>
  );
}

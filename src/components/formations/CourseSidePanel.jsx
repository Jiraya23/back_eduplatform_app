// ════════════════════════════════════════
// 📄 src/components/formations/CourseSidePanel.jsx
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CloudUpload, Globe, Star, Loader2 } from 'lucide-react';
import { useCategories } from '@/hooks/useCategories';

// ── Toggle switch ─────────────────────────
function Toggle({ checked, onChange, colorClass = 'bg-primary', id }) {
  return (
    <label htmlFor={id} className="relative inline-flex items-center cursor-pointer">
      <input
        id={id}
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <div
        className={`w-11 h-6 bg-slate-200 rounded-full peer
          peer-checked:after:translate-x-full peer-checked:after:border-white
          after:content-[''] after:absolute after:top-[2px] after:left-[2px]
          after:bg-white after:border-gray-300 after:border after:rounded-full
          after:h-5 after:w-5 after:transition-all
          peer-checked:${colorClass}`}
      />
    </label>
  );
}

// ── CourseSidePanel ───────────────────────
export default function CourseSidePanel({ form, onChange }) {
  const [dragOver, setDragOver] = useState(false);
  const { categories, loading: categoriesLoading } = useCategories();

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) onChange('coverFile', file);
  }

  const cardStyle = {
    boxShadow: '32px 0 64px -20px rgba(12,28,42,0.06)',
  };

  return (
    <aside className="space-y-6">

      {/* ── Cover image ── */}
      <motion.section
        className="bg-surface-container-lowest rounded-2xl p-6"
        style={cardStyle}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
      >
        <label className="block text-xs font-bold text-slate-500 mb-4 ml-1 uppercase tracking-wider">
          Course Media
        </label>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('cover-upload').click()}
          className={`relative cursor-pointer border-2 border-dashed rounded-2xl overflow-hidden aspect-video bg-surface flex flex-col items-center justify-center text-center p-6 transition-all ${
            dragOver
              ? 'border-primary/60 bg-emerald-50'
              : 'border-outline-variant hover:border-primary/40'
          }`}
          role="button"
          aria-label="Zone de dépôt pour l'image de couverture"
        >
          {form.coverPreview && (
            <img
              src={form.coverPreview}
              alt="Aperçu couverture"
              className="absolute inset-0 w-full h-full object-cover opacity-20 hover:opacity-40 transition-opacity"
            />
          )}
          <CloudUpload size={36} strokeWidth={1.5} className="text-primary mb-2 relative z-10" />
          <p className="text-sm font-bold text-slate-700 relative z-10">Drag &amp; drop cover image</p>
          <p className="text-[10px] text-slate-400 mt-1 relative z-10">Recommended size: 1600×900px</p>
          <input
            id="cover-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                onChange('coverFile', file);
                onChange('coverPreview', URL.createObjectURL(file));
              }
            }}
          />
        </div>
      </motion.section>

      {/* ── Instructor & Meta ── */}
      <motion.section
        className="bg-surface-container-lowest rounded-2xl p-6 space-y-5"
        style={cardStyle}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.15 }}
      >
        {/* Instructor name */}
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wider">
            Instructor Name
          </label>
          <input
            type="text"
            value={form.instructor}
            onChange={(e) => onChange('instructor', e.target.value)}
            className="w-full bg-surface-container-low rounded-xl p-3 text-sm font-semibold outline-none focus:ring-2 focus:ring-primary/20 border-none"
            aria-label="Nom de l'instructeur"
          />
        </div>

        {/* Role */}
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wider">
            Role / Designation
          </label>
          <input
            type="text"
            value={form.instructorRole}
            onChange={(e) => onChange('instructorRole', e.target.value)}
            className="w-full bg-surface-container-low rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 border-none"
            aria-label="Rôle de l'instructeur"
          />
        </div>

        {/* Category + Level */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wider">
              Category
            </label>
            {categoriesLoading ? (
              <div className="flex items-center gap-2 p-3 bg-surface-container-low rounded-xl">
                <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                <span className="text-sm text-slate-500">Chargement...</span>
              </div>
            ) : (
              <select
                value={form.categoryId || ''}
                onChange={(e) => {
                  const id = parseInt(e.target.value);
                  onChange('categoryId', id);
                  const cat = categories.find(c => c.id === id);
                  onChange('category', cat?.nom || '');
                }}
                className="w-full bg-surface-container-low rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 border-none appearance-none cursor-pointer"
                aria-label="Catégorie"
              >
                <option value="">Choisir...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nom}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wider">
              Level
            </label>
            <select
              value={form.level}
              onChange={(e) => onChange('level', e.target.value)}
              className="w-full bg-surface-container-low rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 border-none appearance-none cursor-pointer"
              aria-label="Niveau"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Price + Duration */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wider">
              Price (FCFA)
            </label>
            <div className="relative">
              <input
                type="text"
                value={form.price}
                onChange={(e) => onChange('price', e.target.value)}
                className="w-full bg-surface-container-low rounded-xl p-3 pl-7 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20 border-none"
                aria-label="Prix en FCFA"
              />
              <span className="absolute left-3 top-3.5 text-[10px] text-slate-400 font-bold">₣</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wider">
              Duration
            </label>
            <div className="relative">
              <input
                type="text"
                value={form.duration}
                onChange={(e) => onChange('duration', e.target.value)}
                className="w-full bg-surface-container-low rounded-xl p-3 pr-10 text-sm outline-none focus:ring-2 focus:ring-primary/20 border-none"
                aria-label="Durée en heures"
              />
              <span className="absolute right-3 top-3.5 text-[10px] text-slate-400 font-bold uppercase">hrs</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── Status toggles ── */}
      <motion.section
        className="bg-surface-container-lowest rounded-2xl p-6 space-y-4"
        style={cardStyle}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.2 }}
      >
        {/* Published */}
        <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl">
          <div className="flex items-center gap-3">
            <Globe size={18} strokeWidth={1.5} className="text-primary shrink-0" />
            <div>
              <p className="text-sm font-bold text-on-surface">Published</p>
              <p className="text-[10px] text-slate-500">Visible to all students</p>
            </div>
          </div>
          <Toggle
            id="toggle-published"
            checked={form.published}
            onChange={(v) => onChange('published', v)}
            colorClass="bg-primary"
          />
        </div>

        {/* Featured */}
        <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl">
          <div className="flex items-center gap-3">
            <Star size={18} strokeWidth={1.5} className="text-secondary shrink-0" />
            <div>
              <p className="text-sm font-bold text-on-surface">Featured Course</p>
              <p className="text-[10px] text-slate-500">Show on homepage banner</p>
            </div>
          </div>
          <Toggle
            id="toggle-featured"
            checked={form.featured}
            onChange={(v) => onChange('featured', v)}
            colorClass="bg-secondary"
          />
        </div>
      </motion.section>

    </aside>
  );
}

// ════════════════════════════════════════
// 📄 src/components/formations/FormationSearchFilter.jsx
// ════════════════════════════════════════
'use client';

import { Search, RotateCcw } from 'lucide-react';

// ── FormationSearchFilter ─────────────────
export default function FormationSearchFilter({ search, level, status, onSearch, onLevel, onStatus, onReset }) {
  return (
    <section
      aria-label="Filtres formations"
      className="bg-surface-container-low/50 p-6 rounded-2xl mb-6 flex flex-wrap items-center gap-4"
    >
      {/* ── Search input ── */}
      <div className="flex-1 min-w-[280px] relative">
        <Search
          size={16}
          strokeWidth={1.5}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by title or category..."
          className="w-full pl-11 pr-4 py-3 bg-surface-container-lowest rounded-xl text-sm text-on-surface placeholder:text-outline outline-none focus:ring-2 focus:ring-primary/20 border-none"
          aria-label="Rechercher une formation"
        />
      </div>

      {/* ── Level filter ── */}
      <select
        value={level}
        onChange={(e) => onLevel(e.target.value)}
        className="w-44 py-3 px-4 bg-surface-container-lowest rounded-xl text-sm text-slate-600 outline-none focus:ring-2 focus:ring-primary/20 border-none appearance-none cursor-pointer"
        aria-label="Filtrer par niveau"
      >
        <option value="">All Levels</option>
        <option value="beginner">Beginner</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
      </select>

      {/* ── Status filter ── */}
      <select
        value={status}
        onChange={(e) => onStatus(e.target.value)}
        className="w-44 py-3 px-4 bg-surface-container-lowest rounded-xl text-sm text-slate-600 outline-none focus:ring-2 focus:ring-primary/20 border-none appearance-none cursor-pointer"
        aria-label="Filtrer par statut"
      >
        <option value="">All Status</option>
        <option value="published">Published</option>
        <option value="draft">Draft</option>
      </select>

      {/* ── Reset ── */}
      <button
        onClick={onReset}
        className="px-5 py-3 text-sm font-semibold text-slate-600 hover:text-primary transition-colors flex items-center gap-2"
        aria-label="Réinitialiser les filtres"
      >
        <RotateCcw size={16} strokeWidth={1.5} />
        Reset Filters
      </button>
    </section>
  );
}

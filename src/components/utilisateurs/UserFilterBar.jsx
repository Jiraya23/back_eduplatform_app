// ════════════════════════════════════════
// 📄 src/components/utilisateurs/UserFilterBar.jsx
// ════════════════════════════════════════
'use client';

import { Search, SlidersHorizontal } from 'lucide-react';

export default function UserFilterBar({ search, role, status, onSearch, onRole, onStatus, onReset }) {
  return (
    <div
      className="mb-8 p-4 rounded-2xl flex flex-wrap items-center gap-4 shadow-sm"
      style={{
        background: 'rgba(255,255,255,0.7)',
        backdropFilter: 'blur(24px)',
        boxShadow: '0 1px 4px 0 rgba(188,203,185,0.2)',
      }}
    >
      {/* ── Search ── */}
      <div className="flex-1 min-w-60 relative">
        <Search
          size={16}
          strokeWidth={1.5}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Filter by name or email..."
          className="w-full bg-surface-container-lowest border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
          aria-label="Rechercher un utilisateur"
        />
      </div>

      {/* ── Role ── */}
      <div className="flex items-center gap-2">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Role</label>
        <select
          value={role}
          onChange={(e) => onRole(e.target.value)}
          className="bg-surface-container-lowest border-none rounded-xl py-2 pl-4 pr-8 text-sm focus:ring-2 focus:ring-primary/20 appearance-none font-medium text-slate-700 outline-none cursor-pointer"
          aria-label="Filtrer par rôle"
        >
          <option value="">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Learner">Learner</option>
          <option value="Instructor">Instructor</option>
        </select>
      </div>

      {/* ── Status ── */}
      <div className="flex items-center gap-2">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Status</label>
        <select
          value={status}
          onChange={(e) => onStatus(e.target.value)}
          className="bg-surface-container-lowest border-none rounded-xl py-2 pl-4 pr-8 text-sm focus:ring-2 focus:ring-primary/20 appearance-none font-medium text-slate-700 outline-none cursor-pointer"
          aria-label="Filtrer par statut"
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* ── Reset ── */}
      <button
        onClick={onReset}
        className="w-10 h-10 flex items-center justify-center bg-surface-container-highest text-slate-600 rounded-xl hover:bg-slate-200 transition-colors"
        aria-label="Réinitialiser les filtres"
      >
        <SlidersHorizontal size={18} strokeWidth={1.5} />
      </button>
    </div>
  );
}

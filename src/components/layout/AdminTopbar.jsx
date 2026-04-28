// ════════════════════════════════════════
// 📄 src/components/layout/AdminTopbar.jsx
// ════════════════════════════════════════
'use client';

import Image from 'next/image';
import { Search, Bell, LayoutGrid, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

// ── AdminTopbar ──────────────────────────
export default function AdminTopbar() {
  const { user, logout } = useAuth();

  return (
    <header
      className="sticky top-0 z-40 flex justify-between items-center px-8 h-20"
      style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(24px)' }}
    >

      {/* ── Search ── */}
      <div className="flex items-center gap-3 bg-surface-container-low px-4 py-2.5 rounded-full w-96">
        <Search size={16} strokeWidth={1.5} className="text-outline shrink-0" />
        <input
          type="search"
          placeholder="Rechercher..."
          className="bg-transparent border-none outline-none text-sm w-full text-on-surface placeholder:text-outline"
          aria-label="Recherche globale"
        />
      </div>

      {/* ── Right actions ── */}
      <div className="flex items-center gap-6">

        {/* ── Icon buttons ── */}
        <div className="flex items-center gap-1">
          <button
            className="p-2 text-slate-500 hover:bg-emerald-50 rounded-full transition-all"
            aria-label="Notifications"
          >
            <Bell size={20} strokeWidth={1.5} />
          </button>
          <button
            className="p-2 text-slate-500 hover:bg-emerald-50 rounded-full transition-all"
            aria-label="Menu applications"
          >
            <LayoutGrid size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* ── Divider ── */}
        <div className="h-8 w-px bg-outline-variant/30" aria-hidden="true" />

        {/* ── Profile ── */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-bold text-on-surface">{user?.prenom || user?.name || 'Admin'}</p>
            <p className="text-[10px] font-medium text-primary">{user?.roles?.[0] || 'Administrateur'}</p>
          </div>
          <Image
            src={user?.avatar || '/default-avatar.png'}
            alt={`Avatar de ${user?.prenom || 'Admin'}`}
            width={40}
            height={40}
            className="rounded-full object-cover"
            style={{ border: '2px solid rgba(34,197,94,0.2)' }}
          />
          <button
            onClick={logout}
            className="p-2 text-slate-500 hover:text-tertiary hover:bg-red-50 rounded-full transition-all ml-2"
            aria-label="Déconnexion"
            title="Déconnexion"
          >
            <LogOut size={18} strokeWidth={1.5} />
          </button>
        </div>

      </div>
    </header>
  );
}

// ════════════════════════════════════════
// 📄 src/components/layout/AdminTopbar.jsx
// ════════════════════════════════════════
import Image from 'next/image';
import { Search, Bell, LayoutGrid } from 'lucide-react';
import { adminProfile } from '@/lib/mockData';

// ── AdminTopbar ──────────────────────────
export default function AdminTopbar() {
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
          placeholder="Search analytics or courses..."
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
            <p className="text-sm font-bold text-on-surface">{adminProfile.name}</p>
            <p className="text-[10px] font-medium text-primary">{adminProfile.role}</p>
          </div>
          <Image
            src={adminProfile.avatar}
            alt={`Avatar de ${adminProfile.name}`}
            width={40}
            height={40}
            className="rounded-full object-cover"
            style={{ border: '2px solid rgba(34,197,94,0.2)' }}
          />
        </div>

      </div>
    </header>
  );
}

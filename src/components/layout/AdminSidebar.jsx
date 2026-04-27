// ════════════════════════════════════════
// 📄 src/components/layout/AdminSidebar.jsx
// ════════════════════════════════════════
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, GraduationCap, Users, HelpCircle,
  BarChart2, Settings, LogOut,
} from 'lucide-react';

// ── Nav items ────────────────────────────
const NAV_ITEMS = [
  { href: '/admin',            label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/formations', label: 'Courses',   icon: GraduationCap },
  { href: '/admin/users',      label: 'Users',     icon: Users },
  { href: '/admin/quiz',       label: 'Quizzes',   icon: HelpCircle },
  { href: '/admin/analytics',  label: 'Analytics', icon: BarChart2 },
  { href: '/admin/settings',   label: 'Settings',  icon: Settings },
];

// ── AdminSidebar ─────────────────────────
export default function AdminSidebar() {
  const pathname = usePathname();

  function isActive(href) {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  }

  return (
    <aside
      className="fixed inset-y-0 left-0 w-64 flex flex-col py-8 z-50"
      style={{
        background: '#f8f9ff',
        boxShadow: '32px 0 64px -20px rgba(18,28,42,0.06)',
      }}
      aria-label="Navigation administration"
    >

      {/* ── Logo ── */}
      <div className="px-8 mb-10">
        <p className="text-2xl font-bold tracking-tight text-primary font-headline">
          EduPlattform
        </p>
        <p className="text-xs text-slate-500 font-medium mt-1">Administrator Panel</p>
      </div>

      {/* ── Main nav ── */}
      <nav className="flex-1 space-y-1" aria-label="Navigation principale">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={[
                'flex items-center gap-3 px-6 py-3 text-sm transition-all duration-200',
                active
                  ? 'bg-emerald-50 text-primary font-bold translate-x-1 rounded-r-full mr-4'
                  : 'text-slate-500 hover:text-primary hover:bg-surface-container-low',
              ].join(' ')}
            >
              <Icon size={20} strokeWidth={active ? 2 : 1.5} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* ── Logout ── */}
      <div className="px-6 mt-auto">
        <button
          className="w-full flex items-center gap-3 px-6 py-3 text-sm text-slate-500 hover:text-tertiary hover:bg-tertiary/5 rounded-xl transition-all"
          aria-label="Se déconnecter"
        >
          <LogOut size={20} strokeWidth={1.5} />
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
}

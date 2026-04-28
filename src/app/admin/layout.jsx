// ════════════════════════════════════════
// 📄 src/app/admin/layout.jsx
// ════════════════════════════════════════
'use client';

import AdminSidebar    from '@/components/layout/AdminSidebar';
import AdminTopbar     from '@/components/layout/AdminTopbar';
import PageTransition  from '@/components/layout/PageTransition';
import AuthGuard       from '@/components/layout/AuthGuard';

export default function AdminLayout({ children }) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen bg-surface">
        {/* ── Sidebar fixe ── */}
        <AdminSidebar />

        {/* ── Zone principale ── */}
        <div className="flex-1 flex flex-col ml-64">
          <AdminTopbar />
          <main className="flex-1 overflow-y-auto p-8">
            <PageTransition>{children}</PageTransition>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}

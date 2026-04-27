// ════════════════════════════════════════
// 📄 src/app/admin/layout.jsx
// ════════════════════════════════════════
import AdminSidebar from '@/components/layout/AdminSidebar';
import AdminTopbar  from '@/components/layout/AdminTopbar';

export const metadata = {
  title: {
    template: '%s | EduPlattform Admin',
    default:  'Administration | EduPlattform',
  },
  description: 'Espace administration EduPlattform — gestion des cours, utilisateurs et contenus.',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-surface">

      {/* ── Sidebar fixe ── */}
      <AdminSidebar />

      {/* ── Zone principale ── */}
      <div className="flex-1 flex flex-col ml-64">
        <AdminTopbar />
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>

    </div>
  );
}

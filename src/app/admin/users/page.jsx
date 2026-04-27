// ════════════════════════════════════════
// 📄 src/app/admin/utilisateurs/page.jsx
// ════════════════════════════════════════
'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Upload, UserPlus } from 'lucide-react';
import UserFilterBar from '@/components/utilisateurs/UserFilterBar';
import UserTable     from '@/components/utilisateurs/UserTable';
import UserInsights  from '@/components/utilisateurs/UserInsights';

// ── Mock data ─────────────────────────────
const MOCK_USERS = [
  {
    id: 1,
    name: 'Ndeye Marie',
    email: 'ndeye.marie@sahel.edu',
    role: 'Admin',
    courses: 12,
    status: 'Active',
    joinedAt: 'Oct 24, 2023',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxFqHoTMi8aYDlH6ahF0_rgBL_SIGOZuaVXeBXHo45geLD_CWQUMvfFqZft5bAt1ss5qalRzdEw81K2WtXxGY8Yr6yDhbIq3KB-NjEdsyL4bqeFeIzd1-tYofY3HiPy4KbyCQXQvAtK-jQDfJ1ReR_JlwfIsqHpDHz5QPLzykLgkSL79zfF8uhNHabaheJvGcmztsNtqUEB88g-BMLS5LGTfuSM4BQfCOYcbD79jCteepflpjJohabriCzaJ5CvGeJn0A19Y7w9nw',
  },
  {
    id: 2,
    name: 'Kofi Owusu',
    email: 'kofi.owusu@academy.com',
    role: 'Learner',
    courses: 4,
    status: 'Active',
    joinedAt: 'Jan 12, 2024',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANweeFjEmUu2IVJaHIfW0ECOC6bTpr_fY-uoLHGLIFSrf0NSPHag3KDf-clsai5N4g6SzcemenjpJX--1-WtFQ3onmbmRFxXELfvZn-C_s1HVr50nNinN1A_UufFoXUC0Yv18-oivm-G4-m-eQvHf1yoKadrtld9g3JFoSlo3BKOpcEVtQSsvdrGc2-hTD0q2e8aUoBEwGMROoyyU9CfPhkufKyohU3JVkzwUVhM9e-cuWzWTF6VM2yaBKkqJUtW0qJ78InIwMAok',
  },
  {
    id: 3,
    name: 'Sarah Bocoum',
    email: 'bocoum.s@edu.sn',
    role: 'Instructor',
    courses: 28,
    status: 'Inactive',
    joinedAt: 'Feb 05, 2024',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIE5bPaLNsexRbVHhm_O7TJ5H5IX5Te6H25CBdZhZdVnGO0vadvUEveakI5x7hxQoIhph19h-KpY6aZriLIVZvamW_m9baiRSY9D0pZNLkN_iy_6R1Je_t4CWQu9RU6ohmLlNpb3OtcVA1SXOO3Qhnl9ZzXllEA0XtbT9eFmlt2eEOPogx25pAh-8ybbHOuOqCN0x_r00usV64Q3W6MM8ea-HzpiphzeBGhWVrp8QAPYmZskVGUy9GxtkheCuolhkylrsd8XK-0PQ',
  },
  {
    id: 4,
    name: 'Mamadou Bah',
    email: 'mamadou.bah@learn.gn',
    role: 'Learner',
    courses: 7,
    status: 'Active',
    joinedAt: 'Mar 18, 2024',
    avatar: null,
  },
  {
    id: 5,
    name: 'Aissatou Diallo',
    email: 'a.diallo@campus.ci',
    role: 'Instructor',
    courses: 15,
    status: 'Active',
    joinedAt: 'Apr 01, 2024',
    avatar: null,
  },
];

// ── UserManagementPage ────────────────────
export default function UserManagementPage() {
  const [users, setUsers]   = useState(MOCK_USERS);
  const [search, setSearch] = useState('');
  const [role,   setRole]   = useState('');
  const [status, setStatus] = useState('');

  // ── Filtered list ──
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return users.filter((u) => {
      const matchSearch = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchRole   = !role   || u.role   === role;
      const matchStatus = !status || u.status === status;
      return matchSearch && matchRole && matchStatus;
    });
  }, [users, search, role, status]);

  // ── Toggle active/inactive ──
  function handleToggle(userId) {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' }
          : u
      )
    );
  }

  function handleEdit(user) {
    console.log('Edit user', user);
  }

  function handleReset() {
    setSearch('');
    setRole('');
    setStatus('');
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto"
    >
      {/* ── Page header ── */}
      <motion.div
        className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div>
          <h1
            className="text-3xl font-bold font-headline tracking-tight text-on-surface"
            style={{ letterSpacing: '-0.02em' }}
          >
            User Management
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Control platform access, manage permissions and track learner engagement.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            className="px-5 py-2.5 bg-surface-container-high text-on-surface font-semibold rounded-xl flex items-center gap-2 hover:-translate-y-0.5 transition-all shadow-sm"
            onClick={() => console.log('Export')}
          >
            <Upload size={18} strokeWidth={1.5} />
            Export
          </button>
          <button
            className="hero-gradient px-6 py-2.5 text-white font-bold rounded-xl flex items-center gap-2 hover:-translate-y-0.5 transition-all"
            style={{ boxShadow: '0 8px 24px -6px rgba(0,110,47,0.3)' }}
            onClick={() => console.log('Add user')}
          >
            <UserPlus size={18} strokeWidth={1.5} />
            Add User
          </button>
        </div>
      </motion.div>

      {/* ── Filter bar ── */}
      <UserFilterBar
        search={search}
        role={role}
        status={status}
        onSearch={setSearch}
        onRole={setRole}
        onStatus={setStatus}
        onReset={handleReset}
      />

      {/* ── User table ── */}
      <UserTable
        users={filtered}
        onEdit={handleEdit}
        onToggle={handleToggle}
      />

      {/* ── System insights ── */}
      <UserInsights />
    </motion.div>
  );
}

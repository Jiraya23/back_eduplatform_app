// ════════════════════════════════════════
// 📄 src/app/admin/quiz/page.jsx
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, Plus } from 'lucide-react';
import QuizStatsRow  from '@/components/quiz/QuizStatsRow';
import QuizTable     from '@/components/quiz/QuizTable';
import QuizAdminTip  from '@/components/quiz/QuizAdminTip';
import { mockQuizzes } from '@/lib/mockData';

export default function QuizManagementPage() {
  const [quizzes, setQuizzes] = useState(mockQuizzes);

  function handleDelete(id) {
    setQuizzes((prev) => prev.filter((q) => q.id !== id));
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* ── Page header ── */}
      <motion.div
        className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div>
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-2" aria-label="Fil d'Ariane">
            <Link href="/admin" className="hover:text-primary transition-colors">Dashboard</Link>
            <ChevronRight size={14} strokeWidth={2} />
            <span className="text-primary font-bold">Quiz Management</span>
          </nav>

          <h1
            className="text-4xl font-bold font-headline text-on-surface"
            style={{ letterSpacing: '-0.02em' }}
          >
            Quiz Management
          </h1>
          <p className="text-slate-500 mt-2 max-w-lg text-sm leading-relaxed">
            Create, monitor, and refine assessments across your curriculum to ensure student mastery.
          </p>
        </div>

        {/* CTA */}
        <Link
          href="/admin/quiz/new/edit"
          className="hero-gradient flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white hover:-translate-y-0.5 transition-all active:scale-95 shrink-0"
          style={{ boxShadow: '0 8px 24px -6px rgba(0,110,47,0.3)' }}
        >
          <Plus size={18} strokeWidth={2.5} />
          + New Quiz
        </Link>
      </motion.div>

      {/* ── Stats ── */}
      <QuizStatsRow />

      {/* ── Table ── */}
      <QuizTable quizzes={quizzes} onDelete={handleDelete} />

      {/* ── Admin tip + Quiz Bank ── */}
      <QuizAdminTip />
    </motion.div>
  );
}

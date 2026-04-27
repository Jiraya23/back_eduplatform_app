// ════════════════════════════════════════
// 📄 src/components/quiz/QuizTable.jsx
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Pencil, Trash2, ChevronLeft, ChevronRight, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { mockQuizzes } from '@/lib/mockData';

const ACCENT_COLORS = [
  { bg: 'bg-emerald-100', text: 'text-primary' },
  { bg: 'bg-amber-100',   text: 'text-secondary' },
  { bg: 'bg-blue-100',    text: 'text-blue-600' },
  { bg: 'bg-red-100',     text: 'text-tertiary' },
];

const PAGE_SIZE = 4;

export default function QuizTable({ quizzes = mockQuizzes, onDelete }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(quizzes.length / PAGE_SIZE);
  const paginated = quizzes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <motion.div
      className="bg-surface-container-lowest rounded-2xl overflow-hidden relative"
      style={{ boxShadow: '0 4px 24px -8px rgba(18,28,42,0.08)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 0.2 }}
    >
      {/* Dot pattern */}
      <div
        className="absolute top-0 right-0 w-32 h-32 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, #006e2f 2px, transparent 2px)', backgroundSize: '16px 16px' }}
      />

      {/* Header */}
      <div
        className="p-8 flex justify-between items-center bg-white/50 backdrop-blur-sm"
        style={{ borderBottom: '1px solid rgba(188,203,185,0.12)' }}
      >
        <h3 className="text-xl font-bold font-headline text-on-surface flex items-center gap-2">
          Active Assessments
          <span className="bg-surface-container-high text-on-surface-variant text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
            LIVE
          </span>
        </h3>
        <div className="flex gap-3">
          <button className="bg-surface-container-low text-on-surface-variant px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 border border-outline-variant/20 hover:bg-surface-container transition-colors">
            <SlidersHorizontal size={14} strokeWidth={2} /> Filter
          </button>
          <button className="bg-surface-container-low text-on-surface-variant px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 border border-outline-variant/20 hover:bg-surface-container transition-colors">
            <ArrowUpDown size={14} strokeWidth={2} /> Sort
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low/50">
              {['Title', 'Associated Course', 'Lesson', 'Questions', 'Min Score', 'Actions'].map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={`px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest ${
                    i === 3 || i === 4 ? 'text-center' : i === 5 ? 'text-right' : ''
                  } ${i === 0 ? 'pl-8' : ''} ${i === 5 ? 'pr-8' : ''}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody style={{ borderTop: '1px solid rgba(188,203,185,0.10)' }}>
            <AnimatePresence mode="popLayout">
              {paginated.map((q, i) => {
                const { bg, text } = ACCENT_COLORS[i % ACCENT_COLORS.length];
                return (
                  <motion.tr
                    key={q.id}
                    className="group hover:bg-slate-50/50 transition-colors"
                    style={{ borderBottom: '1px solid rgba(188,203,185,0.10)' }}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.05 }}
                  >
                    {/* Title */}
                    <td className="pl-8 pr-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center ${text} shrink-0`}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M9 9h.01M15 9h.01M9 15h.01M15 15h.01M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                          </svg>
                        </div>
                        <div>
                          <p className="font-bold text-on-surface text-sm">{q.title}</p>
                          <p className="text-xs text-slate-400">Created {q.createdAt}</p>
                        </div>
                      </div>
                    </td>

                    {/* Course */}
                    <td className="px-6 py-5">
                      <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-xs font-medium">
                        {q.course}
                      </span>
                    </td>

                    {/* Lesson */}
                    <td className="px-6 py-5 text-sm text-slate-600">{q.lesson}</td>

                    {/* Questions */}
                    <td className="px-6 py-5 text-center">
                      <span className="text-sm font-bold text-on-surface">{q.questions}</span>
                    </td>

                    {/* Min Score */}
                    <td className="px-6 py-5 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <span className="text-sm font-bold text-primary">{q.minScore}%</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="pl-6 pr-8 py-5 text-right">
                      <div className="flex justify-end gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                        <Link
                          href={`/admin/quiz/${q.id}/edit`}
                          className="p-2 hover:bg-surface-container-high rounded-xl text-slate-400 hover:text-primary transition-all"
                          aria-label={`Modifier ${q.title}`}
                        >
                          <Pencil size={16} strokeWidth={1.5} />
                        </Link>
                        <button
                          onClick={() => onDelete?.(q.id)}
                          className="p-2 hover:bg-red-50 rounded-xl text-slate-400 hover:text-tertiary transition-all"
                          aria-label={`Supprimer ${q.title}`}
                        >
                          <Trash2 size={16} strokeWidth={1.5} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div
        className="p-6 bg-surface-container-low/30 flex items-center justify-between"
        style={{ borderTop: '1px solid rgba(188,203,185,0.10)' }}
      >
        <p className="text-sm text-slate-500 font-medium">
          Showing <span className="text-on-surface font-bold">{(page - 1) * PAGE_SIZE + 1} – {Math.min(page * PAGE_SIZE, quizzes.length)}</span> of{' '}
          <span className="text-on-surface font-bold">{quizzes.length}</span> quizzes
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-outline-variant/20 hover:bg-white transition-all text-slate-400 disabled:opacity-30"
            aria-label="Page précédente"
          >
            <ChevronLeft size={16} strokeWidth={2} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold text-sm transition-all ${
                p === page
                  ? 'hero-gradient text-white shadow-md'
                  : 'border border-outline-variant/20 hover:bg-white text-slate-600'
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-outline-variant/20 hover:bg-white transition-all text-slate-400 disabled:opacity-30"
            aria-label="Page suivante"
          >
            <ChevronRight size={16} strokeWidth={2} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

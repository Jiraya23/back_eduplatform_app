// ════════════════════════════════════════
// 📄 src/components/formations/FormationTable.jsx
// ════════════════════════════════════════
'use client';

import Image from 'next/image';
import Link  from 'next/link';
import { motion } from 'framer-motion';
import { Pencil, Trash2 } from 'lucide-react';

// ── Status badge ─────────────────────────
function StatusBadge({ status }) {
  const isPublished = status === 'published';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-wider ${
        isPublished
          ? 'bg-primary/10 text-primary'
          : 'bg-secondary-container/10 text-on-secondary-container'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isPublished ? 'bg-primary' : 'bg-secondary-container'
        }`}
      />
      {isPublished ? 'Published' : 'Draft'}
    </span>
  );
}

// ── Category badge ───────────────────────
function CategoryBadge({ category }) {
  return (
    <span className="px-3 py-1 bg-surface-container text-slate-600 text-[11px] font-bold rounded-full">
      {category}
    </span>
  );
}

// ── Helpers pour mapper les données API ──
function normalizeFormation(f) {
  return {
    id: f.id,
    title: f.titre ?? f.title ?? 'Sans titre',
    image: f.image_url ?? f.image ?? '/placeholder-course.jpg',
    category: f.categorie?.nom ?? f.category ?? f.categorie ?? 'Non catégorisé',
    level: f.niveau ?? f.level ?? 'N/A',
    enrolled: f.nb_inscriptions ?? f.enrolled ?? f.inscriptions_count ?? 0,
    status: f.est_publiee ? 'published' : (f.status ?? 'draft'),
    updatedAt: f.updated_at ? new Date(f.updated_at).toLocaleDateString() : '-',
  };
}

// ── FormationTable ───────────────────────
export default function FormationTable({ 
  formations, 
  onDelete, 
  onToggleStatus,
  currentPage = 1,
  totalPages = 1,
  totalCount = 0,
  pageSize = 10,
  onPageChange 
}) {
  if (!formations || formations.length === 0) {
    return (
      <div className="bg-surface-container-lowest rounded-2xl py-20 text-center text-slate-400">
        <p className="text-sm font-medium">Aucune formation trouvée.</p>
      </div>
    );
  }

  return (
    <div
      className="bg-surface-container-lowest rounded-2xl overflow-hidden"
      style={{ boxShadow: '0 4px 24px -8px rgba(18,28,42,0.08)' }}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-surface-container-low/30">
            <tr>
              {['Course Image & Title', 'Category', 'Level', 'Enrolled', 'Status', 'Actions'].map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={`px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest ${
                    h === 'Enrolled' ? 'text-center' : h === 'Actions' ? 'text-right' : ''
                  } ${i === 0 ? 'pl-8' : ''} ${h === 'Actions' ? 'pr-8' : ''}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {formations.map((rawF, idx) => {
              const f = normalizeFormation(rawF);
              return (
              <motion.tr
                key={f.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group hover:bg-emerald-50/30 transition-colors"
                style={{ borderTop: '1px solid rgba(188,203,185,0.12)' }}
              >
                {/* ── Image + Title ── */}
                <td className="pl-8 pr-6 py-5">
                  <div className="flex items-center gap-4">
                    <Image
                      src={f.image}
                      alt={f.title}
                      width={64}
                      height={40}
                      className="rounded-lg object-cover w-16 h-10 shrink-0"
                    />
                    <div>
                      <Link
                        href={`/admin/formations/${f.id}/edit`}
                        className="text-sm font-bold text-on-surface hover:text-primary transition-colors block"
                      >
                        {f.title}
                      </Link>
                      <span className="text-[10px] text-slate-400 font-medium">
                        Last updated {f.updatedAt}
                      </span>
                    </div>
                  </div>
                </td>

                {/* ── Category ── */}
                <td className="px-6 py-5">
                  <CategoryBadge category={f.category} />
                </td>

                {/* ── Level ── */}
                <td className="px-6 py-5">
                  <span className="text-sm font-medium text-slate-600">{f.level}</span>
                </td>

                {/* ── Enrolled ── */}
                <td className="px-6 py-5 text-center">
                  <span className="text-sm font-bold text-on-surface">
                    {f.enrolled.toLocaleString()}
                  </span>
                </td>

                {/* ── Status ── */}
                <td className="px-6 py-5">
                  <button
                    onClick={() => onToggleStatus?.(rawF.id, rawF.est_publiee)}
                    className="cursor-pointer"
                  >
                    <StatusBadge status={f.status} />
                  </button>
                </td>

                {/* ── Actions ── */}
                <td className="pl-6 pr-8 py-5 text-right">
                  <div className="flex justify-end gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                    <Link
                      href={`/admin/formations/${f.id}/edit`}
                      className="p-2 text-slate-400 hover:text-primary hover:bg-white rounded-lg transition-all"
                      style={{ boxShadow: '0 1px 4px rgba(18,28,42,0.08)' }}
                      aria-label={`Modifier ${f.title}`}
                    >
                      <Pencil size={16} strokeWidth={1.5} />
                    </Link>
                    <button
                      onClick={() => onDelete?.(rawF.id)}
                      className="p-2 text-slate-400 hover:text-tertiary hover:bg-white rounded-lg transition-all"
                      style={{ boxShadow: '0 1px 4px rgba(18,28,42,0.08)' }}
                      aria-label={`Supprimer ${f.title}`}
                    >
                      <Trash2 size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            )})}
          </tbody>
        </table>
      </div>

      {/* ── Pagination ── */}
      <div
        className="px-8 py-5 flex items-center justify-between"
        style={{ background: 'rgba(239,244,255,0.3)' }}
      >
        <p className="text-xs text-slate-500 font-medium">
          Showing <span className="font-bold text-on-surface">{(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, totalCount)}</span> of{' '}
          <span className="font-bold text-on-surface">{totalCount}</span> results
        </p>
        <div className="flex items-center gap-2">
          {/* Prev */}
          <button
            onClick={() => onPageChange?.(currentPage - 1)}
            disabled={currentPage <= 1}
            className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${
              currentPage <= 1
                ? 'bg-surface-container-lowest text-slate-300 cursor-not-allowed'
                : 'bg-surface-container-lowest text-slate-600 hover:text-primary hover:bg-white'
            }`}
            style={{ boxShadow: '0 1px 4px rgba(18,28,42,0.06)' }}
            aria-label="Page précédente"
          >
            ‹
          </button>
          
          {/* Pages */}
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter(p => {
              // Show first page, last page, current page, and pages around current
              return p === 1 || p === totalPages || (p >= currentPage - 1 && p <= currentPage + 1);
            })
            .reduce((acc, p, idx, arr) => {
              // Add ellipsis when there's a gap
              if (idx > 0 && p - arr[idx - 1] > 1) {
                acc.push({ type: 'ellipsis', key: `ellipsis-${p}` });
              }
              acc.push({ type: 'page', page: p, key: `page-${p}` });
              return acc;
            }, [])
            .map(item => {
              if (item.type === 'ellipsis') {
                return (
                  <span key={item.key} className="px-2 text-slate-300 text-sm">…</span>
                );
              }
              const p = item.page;
              const isActive = p === currentPage;
              return (
                <button
                  key={item.key}
                  onClick={() => onPageChange?.(p)}
                  className={`w-10 h-10 flex items-center justify-center rounded-xl text-sm font-bold transition-all ${
                    isActive
                      ? 'hero-gradient text-white'
                      : 'bg-surface-container-lowest text-slate-600 hover:text-primary hover:bg-white'
                  }`}
                  style={isActive ? { boxShadow: '0 4px 12px -4px rgba(0,110,47,0.3)' } : { boxShadow: '0 1px 4px rgba(18,28,42,0.06)' }}
                  aria-label={`Page ${p}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {p}
                </button>
              );
            })}
          
          {/* Next */}
          <button
            onClick={() => onPageChange?.(currentPage + 1)}
            disabled={currentPage >= totalPages}
            className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${
              currentPage >= totalPages
                ? 'bg-surface-container-lowest text-slate-300 cursor-not-allowed'
                : 'bg-surface-container-lowest text-slate-600 hover:text-primary hover:bg-white'
            }`}
            style={{ boxShadow: '0 1px 4px rgba(18,28,42,0.06)' }}
            aria-label="Page suivante"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

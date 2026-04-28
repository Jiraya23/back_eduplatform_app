// ════════════════════════════════════════
// 📄 src/app/admin/formations/page.jsx
// ════════════════════════════════════════
'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Plus, Loader2 } from 'lucide-react';
import FormationStatsRow    from '@/components/formations/FormationStatsRow';
import FormationSearchFilter from '@/components/formations/FormationSearchFilter';
import FormationTable        from '@/components/formations/FormationTable';
import { useFormations }     from '@/hooks/useFormations';

// ── ManageCoursesPage ────────────────────
export default function ManageCoursesPage() {
  const [search, setSearch] = useState('');
  const [level,  setLevel]  = useState('');
  const [status, setStatus] = useState('');

  // Filtres pour l'API
  const apiFilters = {
    ...(search && { q: search }),
    ...(level && { niveau: level.toUpperCase() }),
    ...(status && { status }),
  };

  const { 
    formations, 
    loading, 
    error, 
    deleteFormation, 
    toggleStatus,
    refresh 
  } = useFormations(apiFilters);

  // ── Filtering côté client (fallback) ──
  const filtered = formations.filter((f) => {
    const fTitle = (f.titre ?? '').toLowerCase();
    const fCat = ((f.categorie?.nom ?? f.categorie ?? '')).toLowerCase();
    const matchSearch = !search || 
                        fTitle.includes(search.toLowerCase()) ||
                        fCat.includes(search.toLowerCase());
    const matchLevel  = !level || (f.niveau ?? '').toLowerCase() === level.toLowerCase();
    const matchStatus = !status || (f.est_publiee ? 'published' : 'draft') === status;
    return matchSearch && matchLevel && matchStatus;
  });

  function handleReset() {
    setSearch('');
    setLevel('');
    setStatus('');
  }

  const handleDelete = useCallback(async (id) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette formation ?')) return;
    const success = await deleteFormation(id);
    if (success) {
      alert('Formation supprimée avec succès');
    }
  }, [deleteFormation]);

  const handleToggleStatus = useCallback(async (id, currentStatus) => {
    const success = await toggleStatus(id, currentStatus);
    if (success) {
      alert(currentStatus ? 'Formation dépubliée' : 'Formation publiée');
    }
  }, [toggleStatus]);

  if (error) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-500">{error}</p>
        <button 
          onClick={refresh}
          className="mt-4 px-4 py-2 bg-primary text-white rounded-lg"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* ── Page header ── */}
      <motion.header
        className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div>
          <h1
            className="text-4xl font-bold font-headline tracking-tight text-on-surface"
            style={{ letterSpacing: '-0.02em' }}
          >
            Gestion des Cours
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Créez, organisez et gérez vos formations.
          </p>
        </div>

        <Link
          href="/admin/formations/nouvelle"
          className="hero-gradient flex items-center gap-2 px-6 py-3.5 text-white font-bold rounded-xl transition-all hover:-translate-y-0.5 shrink-0"
          style={{ boxShadow: '0 16px 32px -8px rgba(0,110,47,0.25)' }}
        >
          <Plus size={18} strokeWidth={2} />
          Nouveau Cours
        </Link>
      </motion.header>

      {/* ── Stats row ── */}
      <FormationStatsRow formations={formations} />

      {/* ── Search + Filters ── */}
      <FormationSearchFilter
        search={search}
        level={level}
        status={status}
        onSearch={setSearch}
        onLevel={setLevel}
        onStatus={setStatus}
        onReset={handleReset}
      />

      {/* ── Loading state ── */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <span className="ml-3 text-slate-500">Chargement des formations...</span>
        </div>
      )}

      {/* ── Table ── */}
      {!loading && (
        <FormationTable 
          formations={filtered} 
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />
      )}

    </motion.div>
  );
}

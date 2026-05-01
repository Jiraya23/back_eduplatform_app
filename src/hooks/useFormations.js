// ════════════════════════════════════════
// 📄 src/hooks/useFormations.js
// Hook pour la gestion des formations (admin)
// ════════════════════════════════════════

'use client';

import { useState, useEffect, useCallback } from 'react';
import { getFormations, deleteFormation, toggleFormationStatus } from '@/lib/api/formations';

export function useFormations(initialFilters = {}) {
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(initialFilters);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);

  const fetchFormations = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getFormations(filters);
      setFormations(data);
      setCurrentPage(1); // Reset to first page on filter change
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchFormations();
  }, [fetchFormations]);

  const removeFormation = async (id) => {
    try {
      await deleteFormation(id);
      setFormations(prev => prev.filter(f => f.id !== id));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    try {
      await toggleFormationStatus(id, !currentStatus);
      setFormations(prev => prev.map(f => 
        f.id === id ? { ...f, est_publiee: !currentStatus } : f
      ));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
  };
  
  const goToPage = (page) => {
    setCurrentPage(page);
  };

  const resetFilters = () => {
    setFilters({});
  };

  // Client-side filtering (search, level, status)
  const filteredFormations = formations.filter((f) => {
    const fTitle = (f.titre ?? '').toLowerCase();
    const fCat = ((f.categorie?.nom ?? f.categorie ?? '')).toLowerCase();
    const matchSearch = !filters.q || 
                        fTitle.includes(filters.q.toLowerCase()) ||
                        fCat.includes(filters.q.toLowerCase());
    const matchLevel = !filters.niveau || (f.niveau ?? '').toLowerCase() === filters.niveau.toLowerCase();
    const matchStatus = !filters.status || (f.est_publiee ? 'published' : 'draft') === filters.status;
    return matchSearch && matchLevel && matchStatus;
  });

  // Pagination calculations
  const totalCount = filteredFormations.length;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedFormations = filteredFormations.slice(startIndex, endIndex);

  return {
    formations,
    paginatedFormations,
    loading,
    error,
    filters,
    currentPage,
    pageSize,
    totalCount,
    totalPages,
    updateFilters,
    resetFilters,
    goToPage,
    refresh: fetchFormations,
    deleteFormation: removeFormation,
    toggleStatus,
  };
}

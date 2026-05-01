// ════════════════════════════════════════
// 📄 src/hooks/useFormations.js
// Hook pour la gestion des formations (admin) - Pagination serveur
// ════════════════════════════════════════

'use client';

import { useState, useEffect, useCallback } from 'react';
import { getFormations, deleteFormation, toggleFormationStatus } from '@/lib/api/formations';

export function useFormations(initialFilters = {}) {
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(initialFilters);
  
  // Pagination serveur
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(15);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const fetchFormations = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Envoyer page et per_page à l'API + filtres
      const params = {
        ...filters,
        page: currentPage,
        per_page: pageSize
      };
      const result = await getFormations(params);
      
      setFormations(result.data);
      setTotalPages(result.meta.last_page);
      setTotalCount(result.meta.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters, currentPage, pageSize]);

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
    setCurrentPage(1); // Reset à la page 1 quand on change les filtres
  };
  
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const resetFilters = () => {
    setFilters({});
    setCurrentPage(1);
  };

  // Les formations sont déjà paginées par le serveur
  // pas besoin de pagination côté client

  return {
    formations,           // formations de la page courante
    paginatedFormations: formations, // alias pour compatibilité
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

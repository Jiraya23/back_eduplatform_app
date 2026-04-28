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

  const fetchFormations = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getFormations(filters);
      setFormations(data);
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
  };

  const resetFilters = () => {
    setFilters({});
  };

  return {
    formations,
    loading,
    error,
    filters,
    updateFilters,
    resetFilters,
    refresh: fetchFormations,
    deleteFormation: removeFormation,
    toggleStatus,
  };
}

// ════════════════════════════════════════
// 📄 src/hooks/useCategories.js
// Hook pour récupérer les catégories
// ════════════════════════════════════════

'use client';

import { useState, useEffect } from 'react';
import { getCategories } from '@/lib/api/categories';

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading, error };
}

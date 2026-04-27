// ════════════════════════════════════════
// 📄 src/hooks/useCurriculum.js
// Hook pour gérer le curriculum (modules + leçons)
// ════════════════════════════════════════

'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { 
  getModules, 
  createModule, 
  updateModule, 
  deleteModule,
  createLecon,
  updateLecon,
  deleteLecon,
} from '@/lib/api/modules';

export function useCurriculum(formationId) {
  const router = useRouter();
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(!!formationId);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Charger les modules si formationId existe
  useEffect(() => {
    if (!formationId || formationId === 'new') {
      setLoading(false);
      return;
    }

    const fetchModules = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getModules(formationId);
        // Ajouter collapsed: false pour l'UI
        setModules(data.map(m => ({ ...m, collapsed: false })));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchModules();
  }, [formationId]);

  // ════════════════════════════════════════
  // MODULES
  // ════════════════════════════════════════

  const addModule = useCallback(async (titre) => {
    if (!formationId || formationId === 'new') {
      // Mode local seulement (formation pas encore créée)
      setModules(prev => [
        ...prev,
        {
          id: `temp-${Date.now()}`,
          titre: titre || `Module ${prev.length + 1}: Nouveau Module`,
          collapsed: false,
          lecons: [],
          isNew: true,
        },
      ]);
      return;
    }

    setSaving(true);
    try {
      const newModule = await createModule(formationId, {
        titre: titre || `Module ${modules.length + 1}: Nouveau Module`,
        icone: '📚',
        ordre: modules.length + 1,
      });
      setModules(prev => [...prev, { ...newModule, collapsed: false, lecons: [] }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }, [formationId, modules.length]);

  const removeModule = useCallback(async (moduleId) => {
    if (String(moduleId).startsWith('temp-')) {
      // Module local non sauvegardé
      setModules(prev => prev.filter(m => m.id !== moduleId));
      return;
    }

    if (!confirm('Supprimer ce module et toutes ses leçons ?')) return;

    setSaving(true);
    try {
      await deleteModule(moduleId);
      setModules(prev => prev.filter(m => m.id !== moduleId));
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }, []);

  const toggleModule = useCallback((moduleId) => {
    setModules(prev =>
      prev.map(m =>
        m.id === moduleId ? { ...m, collapsed: !m.collapsed } : m
      )
    );
  }, []);

  // ════════════════════════════════════════
  // LEÇONS
  // ════════════════════════════════════════

  const addLecon = useCallback(async (moduleId, titre) => {
    const module = modules.find(m => m.id === moduleId);
    if (!module) return;

    if (String(moduleId).startsWith('temp-') || !formationId || formationId === 'new') {
      // Mode local
      setModules(prev =>
        prev.map(m =>
          m.id === moduleId
            ? {
                ...m,
                lecons: [
                  ...m.lecons,
                  {
                    id: `temp-lecon-${Date.now()}`,
                    titre: titre || 'Nouvelle Leçon',
                    type: 'text',
                    isNew: true,
                  },
                ],
              }
            : m
        )
      );
      return;
    }

    setSaving(true);
    try {
      const newLecon = await createLecon(moduleId, {
        module_id: moduleId,
        titre: titre || 'Nouvelle Leçon',
        ordre: module.lecons?.length + 1 || 1,
        status: 'draft',
        contenu_texte: '',
      });
      setModules(prev =>
        prev.map(m =>
          m.id === moduleId
            ? { ...m, lecons: [...m.lecons, newLecon] }
            : m
        )
      );
      // Rediriger vers la page d'édition de la nouvelle leçon
      if (newLecon?.id && formationId) {
        router.push(`/admin/formations/${formationId}/lecons/${newLecon.id}/edit`);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }, [modules, formationId, router]);

  const removeLecon = useCallback(async (moduleId, leconId) => {
    if (String(leconId).startsWith('temp-')) {
      setModules(prev =>
        prev.map(m =>
          m.id === moduleId
            ? { ...m, lecons: m.lecons.filter(l => l.id !== leconId) }
            : m
        )
      );
      return;
    }

    setSaving(true);
    try {
      await deleteLecon(leconId);
      setModules(prev =>
        prev.map(m =>
          m.id === moduleId
            ? { ...m, lecons: m.lecons.filter(l => l.id !== leconId) }
            : m
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }, []);

  return {
    modules,
    loading,
    saving,
    error,
    addModule,
    removeModule,
    toggleModule,
    addLecon,
    removeLecon,
    refresh: () => {},
  };
}

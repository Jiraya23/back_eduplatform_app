// ════════════════════════════════════════
// 📄 src/hooks/useFormation.js
// Hook pour créer/éditer une formation
// ════════════════════════════════════════

'use client';

import { useState, useEffect, useCallback } from 'react';
import { getFormation, createFormation, updateFormation } from '@/lib/api/formations';
import { uploadFile } from '@/lib/api/upload';
import { useRouter } from 'next/navigation';

export function useFormation(id = null) {
  const router = useRouter();
  const [formation, setFormation] = useState(null);
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Charger la formation si ID fourni (mode édition)
  useEffect(() => {
    if (!id) return;
    
    const fetchFormation = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getFormation(id);
        setFormation(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFormation();
  }, [id]);

  // Créer ou mettre à jour
  const save = useCallback(async (data, publish = false) => {
    setSaving(true);
    setError(null);
    try {
      // Mapping des niveaux
      const levelMapping = {
        'Beginner': 'DEBUTANT',
        'Intermediate': 'INTERMEDIAIRE',
        'Advanced': 'AVANCE',
      };

      // Upload de l'image de couverture si un fichier local est sélectionné
      let imageUrl = data.coverPreview || null;
      if (data.coverFile instanceof File) {
        const uploadResult = await uploadFile(data.coverFile, 'image');
        imageUrl = uploadResult.url;
      }

      // Si categorie_id n'est pas fourni, utiliser 1 par défaut
      // Si category est une string, on devra récupérer l'ID via l'API catégories
      const payload = {
        titre: data.title,
        description: data.description || data.overview || '',
        niveau: levelMapping[data.level] || 'DEBUTANT',
        categorie_id: data.categoryId || 1,
        est_publiee: publish,
        image_url: imageUrl,
        description_detaillee: data.overview,
      };

      // Nettoyer les champs undefined
      Object.keys(payload).forEach(key => {
        if (payload[key] === undefined) delete payload[key];
      });

      let result;
      if (id) {
        result = await updateFormation(id, payload);
      } else {
        result = await createFormation(payload);
      }

      // Redirection vers la liste après sauvegarde
      if (!id && result?.id) {
        router.push(`/admin/formations/${result.id}/edit`);
      }

      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSaving(false);
    }
  }, [id, router]);

  return {
    formation,
    loading,
    saving,
    error,
    save,
    setFormation,
  };
}

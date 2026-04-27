// ════════════════════════════════════════
// 📄 src/hooks/useLecon.js
// Hook pour charger/éditer une leçon individuelle
// ════════════════════════════════════════

'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { getLecon, updateLecon, publishLecon, unpublishLecon } from '@/lib/api/modules';

export function useLecon(leconId) {
  const router = useRouter();
  const [lecon, setLecon] = useState(null);
  const [loading, setLoading] = useState(!!leconId);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Charger la leçon
  useEffect(() => {
    if (!leconId) {
      setLoading(false);
      return;
    }

    const fetchLecon = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getLecon(leconId);
        setLecon(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLecon();
  }, [leconId]);

  // Sauvegarder les modifications
  const save = useCallback(async (data) => {
    if (!leconId) return;

    setSaving(true);
    setError(null);
    try {
      // Résoudre l'URL vidéo - null si vide, sinon la valeur
      const videoUrlValue = data.videoUrl || data.video_url || '';
      const videoUrl = videoUrlValue.trim() ? videoUrlValue : null;

      const payload = {
        titre: data.titre,
        description: data.description || '',
        duree: parseInt(data.duree) || 0,
        contenu_texte: data.contenu_texte || '',
        video_url: videoUrl,
        status: data.statut || 'draft',
      };

      const result = await updateLecon(leconId, payload);
      setLecon(result);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSaving(false);
    }
  }, [leconId]);

  // Publier la leçon
  const publish = useCallback(async () => {
    if (!leconId) return;

    setSaving(true);
    try {
      const result = await publishLecon(leconId);
      setLecon(result);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSaving(false);
    }
  }, [leconId]);

  // Dépublier la leçon
  const unpublish = useCallback(async () => {
    if (!leconId) return;

    setSaving(true);
    try {
      const result = await unpublishLecon(leconId);
      setLecon(result);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSaving(false);
    }
  }, [leconId]);

  return {
    lecon,
    loading,
    saving,
    error,
    save,
    publish,
    unpublish,
    setLecon,
  };
}

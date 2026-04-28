// ════════════════════════════════════════
// 📄 src/lib/api/formations.js
// API pour la gestion des formations (côté admin)
// ════════════════════════════════════════

import { api } from './client';

/**
 * Récupère toutes les formations (admin)
 */
export async function getFormations(params = {}) {
  const queryString = new URLSearchParams(params).toString();
  const endpoint = queryString ? `/admin/formations?${queryString}` : '/admin/formations';
  const data = await api.get(endpoint);
  return data.data || [];
}

/**
 * Récupère le détail d'une formation avec modules et leçons
 */
export async function getFormation(id) {
  const data = await api.get(`/formations/${id}`);
  return data.data;
}

/**
 * Crée une nouvelle formation
 */
export async function createFormation(formationData) {
  const data = await api.post('/admin/formations', formationData);
  return data.data;
}

/**
 * Met à jour une formation
 */
export async function updateFormation(id, formationData) {
  const data = await api.put(`/admin/formations/${id}`, formationData);
  return data.data;
}

/**
 * Supprime une formation
 */
export async function deleteFormation(id) {
  await api.delete(`/admin/formations/${id}`);
  return true;
}

/**
 * Publie/Dépublie une formation
 */
export async function toggleFormationStatus(id, publish) {
  const endpoint = publish 
    ? `/admin/formations/${id}/publish` 
    : `/admin/formations/${id}/unpublish`;
  const data = await api.patch(endpoint, {});
  return data.data;
}

/**
 * Récupère les statistiques des formations
 */
export async function getFormationStats() {
  const data = await api.get('/admin/formations/stats');
  return data.data;
}

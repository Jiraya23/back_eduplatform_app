// ════════════════════════════════════════
// 📄 src/lib/api/ressources.js
// API pour la gestion des ressources (admin)
// ════════════════════════════════════════

import { api } from './client';

export async function getRessources(leconId) {
  const data = await api.get(`/admin/lecons/${leconId}/ressources`);
  return data.data || [];
}

export async function createRessource(leconId, ressourceData) {
  const data = await api.post(`/admin/lecons/${leconId}/ressources`, ressourceData);
  return data.data;
}

export async function deleteRessource(ressourceId) {
  await api.delete(`/admin/ressources/${ressourceId}`);
  return true;
}

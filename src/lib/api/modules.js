// ════════════════════════════════════════
// 📄 src/lib/api/modules.js
// API pour la gestion des modules et leçons (admin)
// ════════════════════════════════════════

import { api } from './client';

// ════════════════════════════════════════
// MODULES
// ════════════════════════════════════════

export async function getModules(formationId) {
  const data = await api.get(`/admin/formations/${formationId}/modules`);
  return data.data || [];
}

export async function createModule(formationId, moduleData) {
  const data = await api.post(`/admin/formations/${formationId}/modules`, moduleData);
  return data.data;
}

export async function updateModule(moduleId, moduleData) {
  const data = await api.put(`/admin/modules/${moduleId}`, moduleData);
  return data.data;
}

export async function deleteModule(moduleId) {
  await api.delete(`/admin/modules/${moduleId}`);
  return true;
}

export async function reorderModules(formationId, moduleIds) {
  const data = await api.patch(`/admin/formations/${formationId}/modules/reorder`, {
    module_ids: moduleIds,
  });
  return data.data;
}

// ════════════════════════════════════════
// LEÇONS
// ════════════════════════════════════════

export async function getLecon(leconId) {
  const data = await api.get(`/admin/lecons/${leconId}`);
  return data.data;
}

export async function getLecons(moduleId) {
  const data = await api.get(`/admin/modules/${moduleId}/lecons`);
  return data.data || [];
}

export async function createLecon(moduleId, leconData) {
  const data = await api.post(`/admin/modules/${moduleId}/lecons`, leconData);
  return data.data;
}

export async function updateLecon(leconId, leconData) {
  const data = await api.put(`/admin/lecons/${leconId}`, leconData);
  return data.data;
}

export async function deleteLecon(leconId) {
  await api.delete(`/admin/lecons/${leconId}`);
  return true;
}

export async function reorderLecons(moduleId, leconIds) {
  const data = await api.patch(`/admin/modules/${moduleId}/lecons/reorder`, {
    lecon_ids: leconIds,
  });
  return data.data;
}

export async function publishLecon(leconId) {
  const data = await api.patch(`/admin/lecons/${leconId}/publish`);
  return data.data;
}

export async function unpublishLecon(leconId) {
  const data = await api.patch(`/admin/lecons/${leconId}/unpublish`);
  return data.data;
}

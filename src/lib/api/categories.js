// ════════════════════════════════════════
// 📄 src/lib/api/categories.js
// API pour la gestion des catégories
// ════════════════════════════════════════

import { api } from './client';

/**
 * Récupère toutes les catégories
 */
export async function getCategories() {
  const data = await api.get('/categories');
  return data.data || [];
}

/**
 * Récupère une catégorie par ID
 */
export async function getCategory(id) {
  const data = await api.get(`/categories/${id}`);
  return data.data;
}

/**
 * Crée une catégorie (admin)
 */
export async function createCategory(categoryData) {
  const data = await api.post('/admin/categories', categoryData);
  return data.data;
}

/**
 * Met à jour une catégorie (admin)
 */
export async function updateCategory(id, categoryData) {
  const data = await api.put(`/admin/categories/${id}`, categoryData);
  return data.data;
}

/**
 * Supprime une catégorie (admin)
 */
export async function deleteCategory(id) {
  await api.delete(`/admin/categories/${id}`);
  return true;
}

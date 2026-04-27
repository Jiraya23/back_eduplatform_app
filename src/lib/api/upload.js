// ════════════════════════════════════════
// 📄 src/lib/api/upload.js
// API pour l'upload de fichiers
// ════════════════════════════════════════

import { api } from './client';

/**
 * Upload un fichier
 * @param {File} file - Le fichier à uploader
 * @param {string} type - 'video' ou 'ressource'
 * @returns {Promise<Object>} - Les infos du fichier uploadé
 */
export async function uploadFile(file, type = 'ressource') {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);

  // Le client API détecte automatiquement FormData et ne met pas Content-Type
  // Le navigateur mettra automatiquement multipart/form-data avec le bon boundary
  const data = await api.post('/admin/upload', formData);

  return data.data;
}

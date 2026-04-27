// ════════════════════════════════════════
// 📄 src/components/lecons/LearningResourcesCard.jsx
// ════════════════════════════════════════
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Paperclip, Plus, FileText, Link2, Trash2, Loader2, X, UploadCloud, FileUp } from 'lucide-react';
import { getRessources, createRessource, deleteRessource } from '@/lib/api/ressources';
import { uploadFile } from '@/lib/api/upload';

const ICON_MAP = {
  // Types frontend (minuscules)
  pdf:      { Icon: FileText,   color: 'text-primary', label: 'PDF' },
  video:    { Icon: UploadCloud, color: 'text-secondary', label: 'Video' },
  lien:     { Icon: Link2,      color: 'text-blue-500', label: 'Link' },
  autre:    { Icon: FileText,   color: 'text-slate-400', label: 'File' },
  // Types API (majuscules)
  PDF:      { Icon: FileText,   color: 'text-primary', label: 'PDF' },
  VIDEO:    { Icon: UploadCloud, color: 'text-secondary', label: 'Video' },
  IMAGE:    { Icon: FileText,   color: 'text-purple-500', label: 'Image' },
  DOCUMENT: { Icon: FileText,   color: 'text-blue-500', label: 'Document' },
  CODE:     { Icon: FileText,   color: 'text-green-500', label: 'Code' },
};

function getFileIcon(type) {
  return ICON_MAP[type] || ICON_MAP.autre || ICON_MAP.DOCUMENT;
}

export default function LearningResourcesCard({ leconId }) {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newResource, setNewResource] = useState({ nom: '', url: '', type: 'PDF' });
  const [uploadMode, setUploadMode] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState(null);

  // Charger les ressources
  useEffect(() => {
    if (!leconId) return;

    const fetchResources = async () => {
      try {
        setLoading(true);
        const data = await getRessources(leconId);
        setResources(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, [leconId]);

  async function handleAddResource() {
    if (!newResource.nom || !newResource.url) return;

    setSaving(true);
    try {
      const created = await createRessource(leconId, newResource);
      setResources((prev) => [...prev, created]);
      setNewResource({ nom: '', url: '', type: 'PDF' });
      setSelectedFile(null);
      setShowAddForm(false);
    } catch (err) {
      alert('Erreur: ' + err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleFileUpload(file) {
    if (!file) return;

    // Vérifier la taille (max 50MB pour les ressources)
    if (file.size > 50 * 1024 * 1024) {
      alert('Le fichier est trop grand. Taille maximum : 50MB');
      return;
    }

    setSaving(true);
    try {
      const uploadResult = await uploadFile(file, 'ressource');

      // Détecter le type de fichier (en majuscules pour l'API)
      let fileType = 'DOCUMENT';
      if (file.type.includes('pdf')) fileType = 'PDF';
      else if (file.type.includes('video')) fileType = 'VIDEO';
      else if (file.type.includes('image')) fileType = 'IMAGE';

      const created = await createRessource(leconId, {
        nom: file.name,
        url: uploadResult.url,
        type: fileType,
      });

      setResources((prev) => [...prev, created]);
      setSelectedFile(null);
      setUploadMode(false);
      setShowAddForm(false);
      alert('Fichier uploadé avec succès !');
    } catch (err) {
      alert('Erreur lors de l\'upload : ' + err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleRemoveResource(id) {
    if (!confirm('Supprimer cette ressource ?')) return;

    try {
      await deleteRessource(id);
      setResources((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      alert('Erreur: ' + err.message);
    }
  }

  function getFileMeta(resource) {
    const typeLabel = ICON_MAP[resource.type]?.label || 'File';
    return `${typeLabel} • ${new URL(resource.url, window.location.origin).hostname || 'External'}`;
  }

  if (loading) {
    return (
      <motion.section
        className="bg-surface-container-lowest rounded-2xl p-8"
        style={{ boxShadow: '0 4px 24px -8px rgba(18,28,42,0.08)' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.2 }}
      >
        <div className="flex items-center justify-center py-8">
          <Loader2 className="animate-spin text-primary" size={24} />
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section
      className="bg-surface-container-lowest rounded-2xl p-8"
      style={{ boxShadow: '0 4px 24px -8px rgba(18,28,42,0.08)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 0.2 }}
    >
      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="p-2 bg-tertiary/10 text-tertiary rounded-xl">
            <Paperclip size={20} strokeWidth={1.5} />
          </span>
          <h2 className="text-lg font-semibold font-headline text-on-surface">Learning Resources</h2>
        </div>
        <button
          type="button"
          onClick={() => setShowAddForm(!showAddForm)}
          disabled={saving}
          className="flex items-center gap-1.5 text-primary font-bold text-sm hover:underline decoration-2 underline-offset-4 disabled:opacity-50"
        >
          <Plus size={16} strokeWidth={2.5} />
          Add Resource
        </button>
      </div>

      {/* ── Add Resource Form ── */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-6"
          >
            <div className="bg-surface-container-low rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-on-surface">Nouvelle ressource</h3>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="p-1 text-slate-400 hover:text-tertiary"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Toggle Upload / URL */}
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setUploadMode(false)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    !uploadMode ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Link2 size={14} className="inline mr-1" />
                  URL Externe
                </button>
                <button
                  onClick={() => setUploadMode(true)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    uploadMode ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <FileUp size={14} className="inline mr-1" />
                  Fichier Local
                </button>
              </div>

              {uploadMode ? (
                // Mode Upload de fichier
                <div className="space-y-4">
                  <div
                    onClick={() => document.getElementById('file-upload')?.click()}
                    className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center cursor-pointer hover:border-primary hover:bg-slate-50 transition-colors"
                  >
                    {selectedFile ? (
                      <div className="space-y-2">
                        <FileText size={32} className="mx-auto text-primary" />
                        <p className="text-sm font-medium text-on-surface">{selectedFile.name}</p>
                        <p className="text-xs text-slate-400">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedFile(null);
                          }}
                          className="text-xs text-tertiary hover:underline"
                        >
                          Changer de fichier
                        </button>
                      </div>
                    ) : (
                      <>
                        <UploadCloud size={32} className="mx-auto text-slate-400 mb-2" />
                        <p className="text-sm text-slate-600">Cliquez pour sélectionner un fichier</p>
                        <p className="text-xs text-slate-400">PDF, images (Max 50MB)</p>
                      </>
                    )}
                    <input
                      id="file-upload"
                      type="file"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          setSelectedFile(e.target.files[0]);
                        }
                      }}
                      className="hidden"
                    />
                  </div>

                  <button
                    onClick={() => selectedFile && handleFileUpload(selectedFile)}
                    disabled={saving || !selectedFile}
                    className="w-full bg-primary text-white rounded-lg py-2 text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {saving && <Loader2 size={16} className="animate-spin" />}
                    {saving ? 'Upload...' : 'Uploader'}
                  </button>
                </div>
              ) : (
                // Mode URL Externe
                <>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Nom</label>
                    <input
                      type="text"
                      value={newResource.nom}
                      onChange={(e) => setNewResource((p) => ({ ...p, nom: e.target.value }))}
                      placeholder="Ex: Support de cours.pdf"
                      className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-200 focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">URL</label>
                    <input
                      type="url"
                      value={newResource.url}
                      onChange={(e) => setNewResource((p) => ({ ...p, url: e.target.value }))}
                      placeholder="https://..."
                      className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-200 focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Type</label>
                    <select
                      value={newResource.type}
                      onChange={(e) => setNewResource((p) => ({ ...p, type: e.target.value }))}
                      className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-200 focus:border-primary focus:outline-none"
                    >
                      <option value="PDF">PDF</option>
                      <option value="VIDEO">Vidéo</option>
                      <option value="DOCUMENT">Document</option>
                      <option value="IMAGE">Image</option>
                      <option value="CODE">Code</option>
                    </select>
                  </div>

                  <button
                    onClick={handleAddResource}
                    disabled={saving || !newResource.nom || !newResource.url}
                    className="w-full bg-primary text-white rounded-lg py-2 text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {saving && <Loader2 size={16} className="animate-spin" />}
                    {saving ? 'Ajout...' : 'Ajouter'}
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Resource list ── */}
      <div className="space-y-3">
        <AnimatePresence>
          {resources.map((res) => {
            const { Icon, color } = getFileIcon(res.type);
            return (
              <motion.div
                key={res.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl group hover:bg-white transition-all"
                whileHover={{ boxShadow: '0 4px 16px -4px rgba(18,28,42,0.10)' }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Icon size={18} strokeWidth={1.5} className={color} />
                  </div>
                  <div>
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-on-surface hover:text-primary transition-colors"
                    >
                      {res.nom}
                    </a>
                    <p className="text-[10px] text-slate-400 font-medium uppercase">{getFileMeta(res)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveResource(res.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-tertiary transition-all"
                  aria-label={`Supprimer ${res.nom}`}
                >
                  <Trash2 size={16} strokeWidth={1.5} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {resources.length === 0 && !showAddForm && (
          <p className="text-sm text-slate-400 text-center py-6">
            Aucune ressource attachée. Cliquez sur "Add Resource" pour ajouter.
          </p>
        )}
      </div>
    </motion.section>
  );
}

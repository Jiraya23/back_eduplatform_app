// ════════════════════════════════════════
// 📄 src/components/formations/LessonEditor.jsx
// Éditeur de contenu de leçon (vidéo + texte + ressources)
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Video, FileText, Paperclip, X, Upload, 
  Save, Loader2, Link as LinkIcon, Trash2 
} from 'lucide-react';

export default function LessonEditor({ lesson, onSave, onClose, saving }) {
  const [form, setForm] = useState({
    titre: lesson?.titre || '',
    url_video: lesson?.url_video || '',
    contenu_texte: lesson?.contenu_texte || '',
    duree_video_secondes: lesson?.duree_video_secondes || '',
    status: lesson?.status || 'draft',
  });

  const [activeTab, setActiveTab] = useState('content');
  const [ressources, setRessources] = useState(lesson?.ressources || []);

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleAddRessource = () => {
    const nom = prompt('Nom de la ressource:');
    const url = prompt('URL de la ressource:');
    if (nom && url) {
      setRessources(prev => [...prev, { nom, url, type: 'PDF' }]);
    }
  };

  const handleRemoveRessource = (idx) => {
    setRessources(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, ressources });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        className="bg-surface-container-lowest rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant/20">
          <h2 className="text-lg font-bold font-headline text-on-surface">
            Éditer la leçon
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-container rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-6 pt-4">
          {[
            { id: 'content', label: 'Contenu', icon: FileText },
            { id: 'video', label: 'Vidéo', icon: Video },
            { id: 'ressources', label: 'Ressources', icon: Paperclip },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-t-xl font-medium text-sm transition-all ${
                activeTab === tab.id
                  ? 'bg-surface-container-low text-primary'
                  : 'text-slate-500 hover:text-on-surface'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[60vh]">
          {/* Titre toujours visible */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
              Titre de la leçon
            </label>
            <input
              type="text"
              value={form.titre}
              onChange={(e) => handleChange('titre', e.target.value)}
              className="w-full bg-surface-container-low rounded-xl p-4 text-lg font-semibold outline-none focus:ring-2 focus:ring-primary/20 border-none"
              placeholder="Titre de la leçon..."
            />
          </div>

          {/* Tab: Contenu */}
          {activeTab === 'content' && (
            <div className="space-y-4">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Contenu texte
              </label>
              <textarea
                value={form.contenu_texte}
                onChange={(e) => handleChange('contenu_texte', e.target.value)}
                rows={12}
                className="w-full bg-surface-container-low rounded-xl p-4 text-sm outline-none focus:ring-2 focus:ring-primary/20 border-none resize-none"
                placeholder="Contenu de la leçon..."
              />
            </div>
          )}

          {/* Tab: Vidéo */}
          {activeTab === 'video' && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
                  URL de la vidéo
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={form.url_video}
                    onChange={(e) => handleChange('url_video', e.target.value)}
                    className="flex-1 bg-surface-container-low rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 border-none"
                    placeholder="https://youtube.com/watch?v=..."
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  YouTube, Vimeo, ou URL directe (.mp4, .webm)
                </p>
              </div>

              {form.url_video && (
                <div className="aspect-video bg-slate-900 rounded-xl overflow-hidden">
                  <iframe
                    src={form.url_video.includes('youtube') 
                      ? form.url_video.replace('watch?v=', 'embed/')
                      : form.url_video}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
                    Durée (secondes)
                  </label>
                  <input
                    type="number"
                    value={form.duree_video_secondes}
                    onChange={(e) => handleChange('duree_video_secondes', e.target.value)}
                    className="w-full bg-surface-container-low rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 border-none"
                    placeholder="Ex: 900 (15 min)"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
                    Statut
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    className="w-full bg-surface-container-low rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 border-none"
                  >
                    <option value="draft">Brouillon</option>
                    <option value="published">Publié</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Tab: Ressources */}
          {activeTab === 'ressources' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Ressources attachées
                </label>
                <button
                  type="button"
                  onClick={handleAddRessource}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
                >
                  <Upload size={14} />
                  Ajouter
                </button>
              </div>

              {ressources.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <Paperclip size={32} className="mx-auto mb-2 opacity-50" />
                  <p>Aucune ressource</p>
                  <p className="text-sm">Ajoutez des PDF, images, documents...</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {ressources.map((res, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 bg-surface-container-low rounded-xl"
                    >
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <LinkIcon size={18} className="text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{res.nom}</p>
                        <p className="text-xs text-slate-500 truncate">{res.url}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveRessource(idx)}
                        className="p-2 text-slate-400 hover:text-tertiary transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </form>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-outline-variant/20">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 font-medium text-slate-600 hover:text-on-surface transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-all disabled:opacity-50"
          >
            {saving && <Loader2 size={16} className="animate-spin" />}
            <Save size={16} />
            Enregistrer
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

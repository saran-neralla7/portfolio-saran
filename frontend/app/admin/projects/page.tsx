// ───────────────────────────────────────────────────────
// Admin Projects Page — CRUD Management
// ───────────────────────────────────────────────────────

'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, Image as ImageIcon } from 'lucide-react';

// Helper: ensure value is an array (handles JSON strings from SQLite)
function ensureArray(val: any): string[] {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    try { const parsed = JSON.parse(val); return Array.isArray(parsed) ? parsed : []; }
    catch { return []; }
  }
  return [];
}

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  techStack: string[];
  imageUrl?: string;
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  displayOrder: number;
}

const emptyProject: Omit<Project, 'id'> = {
  title: '', description: '', category: 'FULLSTACK', techStack: [],
  githubUrl: '', liveUrl: '', featured: false, displayOrder: 0,
};

export default function AdminProjectsPage() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Partial<Project> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [techInput, setTechInput] = useState('');
  const [toast, setToast] = useState('');
  const [uploading, setUploading] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchProjects = async () => {
    try {
      const res = await fetch(`${API}/projects`, { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        // Parse techStack JSON strings into arrays
        setProjects(data.map((p: any) => ({ ...p, techStack: ensureArray(p.techStack) })));
      }
    } catch {}
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleSave = async () => {
    if (!editing) return;
    const method = isNew ? 'POST' : 'PUT';
    const url = isNew ? `${API}/projects` : `${API}/projects/${editing.id}`;

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ ...editing, techStack: JSON.stringify(editing.techStack || []) }),
      });
      if (res.ok) {
        showToast(isNew ? 'Project created!' : 'Project updated!');
        setEditing(null);
        fetchProjects();
      }
    } catch {
      showToast('Failed to save project');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    try {
      const res = await fetch(`${API}/projects/${id}`, {
        method: 'DELETE', credentials: 'include',
      });
      if (res.ok) {
        showToast('Project deleted');
        fetchProjects();
      }
    } catch {}
  };

  const addTech = () => {
    if (techInput.trim() && editing) {
      setEditing({ ...editing, techStack: [...(editing.techStack || []), techInput.trim()] });
      setTechInput('');
    }
  };

  const removeTech = (index: number) => {
    if (editing) {
      const newStack = [...(editing.techStack || [])];
      newStack.splice(index, 1);
      setEditing({ ...editing, techStack: newStack });
    }
  };

  const handleImageUpload = async (file: File) => {
    if (!file || !editing) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await fetch(`${API}/upload`, {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        const data = await res.json();
        setEditing({ ...editing, imageUrl: data.url });
        showToast('Image uploaded successfully');
      } else {
        showToast('Image upload failed');
      }
    } catch {
      showToast('Image upload error');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text-primary">Projects</h1>
        <button
          onClick={() => { setEditing(emptyProject); setIsNew(true); }}
          className="btn-primary text-sm gap-2"
        >
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {/* Project List */}
      <div className="space-y-3">
        {projects.map((project) => (
          <div key={project.id} className="glass-card p-4 flex items-center justify-between gap-4 group hover:border-accent/30 transition-colors">
            <div 
              className="flex-1 min-w-0 cursor-pointer flex flex-col justify-center py-1"
              onClick={() => { setEditing({...project, techStack: ensureArray(project.techStack)}); setIsNew(false); }}
            >
              <div className="flex items-center gap-3">
                <h3 className="font-semibold text-text-primary truncate">{project.title}</h3>
                {project.featured && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-accent/10 text-accent">
                    Featured
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-bg-hover text-text-muted">
                  {project.category}
                </span>
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={() => { setEditing({...project, techStack: ensureArray(project.techStack)}); setIsNew(false); }}
                className="p-2 rounded-lg bg-bg-hover text-text-muted hover:text-accent transition-colors"
                title="Edit Project"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(project.id)}
                className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                title="Delete Project"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <p className="text-text-muted text-center py-12">No projects yet. Add one above!</p>
        )}
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editing && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setEditing(null)}
          >
            <motion.div
              className="glass-card w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 space-y-5"
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-text-primary">
                  {isNew ? 'New Project' : 'Edit Project'}
                </h2>
                <button onClick={() => setEditing(null)} className="text-text-muted hover:text-text-primary">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">Title</label>
                  <input
                    value={editing.title || ''}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"
                    placeholder="Project title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">Description</label>
                  <textarea
                    value={editing.description || ''}
                    onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50 resize-none"
                    placeholder="Describe the project..."
                  />
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">Project Image</label>
                  <div className="flex items-center gap-4">
                    {editing.imageUrl ? (
                      <img src={editing.imageUrl} alt="Project" className="w-16 h-16 rounded-xl object-cover border border-border" />
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-bg-tertiary border border-border flex items-center justify-center text-text-muted">
                        <ImageIcon className="w-6 h-6" />
                      </div>
                    )}
                    <div className="flex-1">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files.length > 0) {
                            handleImageUpload(e.target.files[0]);
                          }
                        }}
                        className="hidden"
                        id="imageUpload"
                      />
                      <label
                        htmlFor="imageUpload"
                        className="btn-secondary py-2 px-4 cursor-pointer inline-flex items-center gap-2 text-sm"
                      >
                        {uploading ? 'Uploading...' : (editing.imageUrl ? 'Change Image' : 'Upload Image')}
                      </label>
                      <p className="text-xs text-text-muted mt-2">Max size: 10MB. Format: JPG, PNG, WebP.</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Category</label>
                    <select
                      value={editing.category || 'FULLSTACK'}
                      onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"
                    >
                      <option value="FULLSTACK">Full Stack</option>
                      <option value="FRONTEND">Frontend</option>
                      <option value="BACKEND">Backend</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Display Order</label>
                    <input
                      type="number"
                      value={editing.displayOrder || 0}
                      onChange={(e) => setEditing({ ...editing, displayOrder: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"
                    />
                  </div>
                </div>

                {/* Tech Stack Tags */}
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">Tech Stack</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {editing.techStack?.map((tech, i) => (
                      <span key={i} className="badge-glow flex items-center gap-1">
                        {tech}
                        <button onClick={() => removeTech(i)} className="hover:text-red-400">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={techInput}
                      onChange={(e) => setTechInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())}
                      className="flex-1 px-4 py-2 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"
                      placeholder="Add technology..."
                    />
                    <button onClick={addTech} className="px-4 py-2 rounded-xl bg-bg-hover text-text-secondary text-sm hover:text-text-primary">
                      Add
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">GitHub URL</label>
                    <input
                      value={editing.githubUrl || ''}
                      onChange={(e) => setEditing({ ...editing, githubUrl: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"
                      placeholder="https://github.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Live URL</label>
                    <input
                      value={editing.liveUrl || ''}
                      onChange={(e) => setEditing({ ...editing, liveUrl: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.featured || false}
                    onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                    className="w-4 h-4 rounded bg-bg-tertiary border-border text-accent focus:ring-accent"
                  />
                  <span className="text-sm text-text-secondary">Featured project</span>
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={handleSave} className="btn-primary flex-1 gap-2">
                  <Save className="w-4 h-4" /> Save
                </button>
                <button onClick={() => setEditing(null)} className="btn-secondary flex-1">
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="fixed bottom-6 right-6 z-[60] px-5 py-3 rounded-xl bg-accent text-white text-sm font-medium shadow-lg"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ───────────────────────────────────────────────────────
// Admin Experience Page — CRUD
// ───────────────────────────────────────────────────────

'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, Briefcase } from 'lucide-react';

interface Experience { id: string; company: string; role: string; startDate: string; endDate: string | null; description: string; displayOrder: number; }
const empty: Omit<Experience, 'id'> = { company: '', role: '', startDate: '', endDate: '', description: '', displayOrder: 0 };

export default function AdminExperiencePage() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
  const [items, setItems] = useState<Experience[]>([]);
  const [editing, setEditing] = useState<Partial<Experience> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (m: string) => { setToast(m); setTimeout(() => setToast(''), 3000); };
  const fetchItems = async () => { try { const r = await fetch(`${API}/experience`, { credentials: 'include' }); if (r.ok) setItems(await r.json()); } catch {} };
  useEffect(() => { fetchItems(); }, []);

  const handleSave = async () => {
    if (!editing) return;
    const payload = { ...editing, startDate: editing.startDate ? new Date(editing.startDate).toISOString() : undefined, endDate: editing.endDate ? new Date(editing.endDate).toISOString() : null };
    const method = isNew ? 'POST' : 'PUT';
    const url = isNew ? `${API}/experience` : `${API}/experience/${editing.id}`;
    try { const r = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(payload) }); if (r.ok) { showToast(isNew ? 'Created!' : 'Updated!'); setEditing(null); fetchItems(); } } catch { showToast('Failed'); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete?')) return;
    try { await fetch(`${API}/experience/${id}`, { method: 'DELETE', credentials: 'include' }); showToast('Deleted'); fetchItems(); } catch {}
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text-primary">Experience</h1>
        <button onClick={() => { setEditing(empty); setIsNew(true); }} className="btn-primary text-sm gap-2"><Plus className="w-4 h-4" /> Add</button>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="glass-card p-5 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <Briefcase className="w-5 h-5 text-accent flex-shrink-0" />
              <div className="min-w-0">
                <p className="font-semibold text-text-primary truncate">{item.role}</p>
                <p className="text-sm text-text-muted truncate">{item.company}</p>
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => { setEditing({...item, startDate: item.startDate?.split('T')[0], endDate: item.endDate?.split('T')[0] || ''}); setIsNew(false); }} className="p-2 rounded-lg bg-bg-hover text-text-muted hover:text-accent"><Pencil className="w-4 h-4" /></button>
              <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg bg-bg-hover text-text-muted hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {editing && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setEditing(null)}>
            <motion.div className="glass-card w-full max-w-lg p-6 space-y-4" initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between"><h2 className="text-lg font-bold text-text-primary">{isNew ? 'New' : 'Edit'} Experience</h2><button onClick={() => setEditing(null)}><X className="w-5 h-5 text-text-muted" /></button></div>
              {[{k:'company',l:'Company'},{k:'role',l:'Role'}].map(({k,l})=>(<div key={k}><label className="block text-sm font-medium text-text-secondary mb-1">{l}</label><input value={(editing as any)[k]||''} onChange={e=>setEditing({...editing,[k]:e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"/></div>))}
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-text-secondary mb-1">Start Date</label><input type="date" value={editing.startDate||''} onChange={e=>setEditing({...editing,startDate:e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"/></div>
                <div><label className="block text-sm font-medium text-text-secondary mb-1">End Date</label><input type="date" value={editing.endDate||''} onChange={e=>setEditing({...editing,endDate:e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50" placeholder="Leave empty for current"/></div>
              </div>
              <div><label className="block text-sm font-medium text-text-secondary mb-1">Description</label><textarea value={editing.description||''} onChange={e=>setEditing({...editing,description:e.target.value})} rows={4} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50 resize-none"/></div>
              <div className="flex gap-3"><button onClick={handleSave} className="btn-primary flex-1 gap-2"><Save className="w-4 h-4"/>Save</button><button onClick={()=>setEditing(null)} className="btn-secondary flex-1">Cancel</button></div>
            </motion.div>
          </motion.div>
        )}
        {toast && (<motion.div className="fixed bottom-6 right-6 z-[60] px-5 py-3 rounded-xl bg-accent text-white text-sm font-medium shadow-lg" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}}>{toast}</motion.div>)}
      </AnimatePresence>
    </div>
  );
}

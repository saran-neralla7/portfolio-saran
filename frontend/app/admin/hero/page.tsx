// Admin Hero Content Editor
'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, Plus, X, Sparkles } from 'lucide-react';

// Helper: ensure value is an array (handles JSON strings from SQLite)
function ensureArray(val: any): string[] {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    try { const parsed = JSON.parse(val); return Array.isArray(parsed) ? parsed : []; }
    catch { return []; }
  }
  return [];
}

export default function AdminHeroPage() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
  const [hero, setHero] = useState<any>(null);
  const [roleInput, setRoleInput] = useState('');
  const [toast, setToast] = useState('');
  const showToast = (m: string) => { setToast(m); setTimeout(() => setToast(''), 3000); };

  useEffect(() => {
    fetch(`${API}/hero`).then(r => r.json()).then((data) => {
      // Parse roles from JSON string to array on load
      setHero({ ...data, roles: ensureArray(data.roles) });
    }).catch(() => {});
  }, []);

  const handleSave = async () => {
    try {
      // Send roles back as JSON string for SQLite storage
      const payload = { ...hero, roles: JSON.stringify(hero.roles) };
      const r = await fetch(`${API}/hero`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(payload) });
      if (r.ok) showToast('Hero content saved!');
    } catch { showToast('Failed'); }
  };

  const addRole = () => {
    if (roleInput.trim() && hero) {
      setHero({ ...hero, roles: [...(hero.roles || []), roleInput.trim()] });
      setRoleInput('');
    }
  };

  const removeRole = (i: number) => {
    if (hero) { const r = [...hero.roles]; r.splice(i, 1); setHero({ ...hero, roles: r }); }
  };

  if (!hero) return <div className="text-text-muted">Loading...</div>;

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold text-text-primary">Hero Content</h1>
      <div className="glass-card p-6 space-y-5">
        {[{ k: 'greeting', l: 'Greeting Text' }, { k: 'name', l: 'Display Name' }, { k: 'ctaPrimaryText', l: 'Primary Button Text' }, { k: 'ctaSecondaryText', l: 'Secondary Button Text' }].map(({ k, l }) => (
          <div key={k}><label className="block text-sm font-medium text-text-secondary mb-1.5">{l}</label><input value={hero[k] || ''} onChange={e => setHero({ ...hero, [k]: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50" /></div>
        ))}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">Animated Roles</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {hero.roles?.map((role: string, i: number) => (
              <span key={i} className="badge-glow flex items-center gap-1">{role}<button onClick={() => removeRole(i)}><X className="w-3 h-3" /></button></span>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={roleInput} onChange={e => setRoleInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addRole())} className="flex-1 px-4 py-2 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50" placeholder="Add role..." />
            <button onClick={addRole} className="px-4 py-2 rounded-xl bg-bg-hover text-text-secondary text-sm">Add</button>
          </div>
        </div>
        <button onClick={handleSave} className="btn-primary gap-2"><Save className="w-4 h-4" /> Save Hero Content</button>
      </div>
      <AnimatePresence>{toast && (<motion.div className="fixed bottom-6 right-6 z-[60] px-5 py-3 rounded-xl bg-accent text-white text-sm font-medium shadow-lg" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>{toast}</motion.div>)}</AnimatePresence>
    </div>
  );
}

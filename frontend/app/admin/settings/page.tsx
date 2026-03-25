// Admin Settings Page
'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, Settings } from 'lucide-react';

export default function AdminSettingsPage() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
  const [settings, setSettings] = useState<any>(null);
  const [toast, setToast] = useState('');
  const showToast = (m: string) => { setToast(m); setTimeout(() => setToast(''), 3000); };

  useEffect(() => { fetch(`${API}/settings`).then(r => r.json()).then(setSettings).catch(() => {}); }, []);

  const handleSave = async () => {
    try {
      const r = await fetch(`${API}/settings`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(settings) });
      if (r.ok) showToast('Settings saved!');
    } catch { showToast('Failed'); }
  };

  if (!settings) return <div className="text-text-muted">Loading...</div>;

  const toggles = [
    { k: 'showTestimonials', l: 'Show Testimonials Section' },
    { k: 'showGithubStats', l: 'Show GitHub Stats' },
    { k: 'showSpotifyWidget', l: 'Show Spotify Widget' },
    { k: 'showVisitorCounter', l: 'Show Visitor Counter' },
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
      <div className="glass-card p-6 space-y-5">
        {[{ k: 'siteName', l: 'Site Name' }, { k: 'siteDescription', l: 'Site Description' }].map(({ k, l }) => (
          <div key={k}><label className="block text-sm font-medium text-text-secondary mb-1.5">{l}</label><input value={settings[k] || ''} onChange={e => setSettings({ ...settings, [k]: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50" /></div>
        ))}
        <div className="space-y-3 pt-2">
          <p className="text-sm font-medium text-text-secondary">Feature Toggles</p>
          {toggles.map(({ k, l }) => (
            <label key={k} className="flex items-center justify-between p-3 rounded-xl bg-bg-tertiary border border-border cursor-pointer hover:border-border-hover transition-all">
              <span className="text-sm text-text-primary">{l}</span>
              <input type="checkbox" checked={settings[k] ?? false} onChange={e => setSettings({ ...settings, [k]: e.target.checked })} className="w-4 h-4 rounded text-accent" />
            </label>
          ))}
        </div>
        <button onClick={handleSave} className="btn-primary gap-2"><Save className="w-4 h-4" /> Save Settings</button>
      </div>
      <AnimatePresence>{toast && (<motion.div className="fixed bottom-6 right-6 z-[60] px-5 py-3 rounded-xl bg-accent text-white text-sm font-medium shadow-lg" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>{toast}</motion.div>)}</AnimatePresence>
    </div>
  );
}

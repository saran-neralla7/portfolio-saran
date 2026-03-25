// ───────────────────────────────────────────────────────
// Admin Profile Page — Edit bio, photo, resume, socials
// ───────────────────────────────────────────────────────

'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, Upload, User } from 'lucide-react';

export default function AdminProfilePage() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
  const [profile, setProfile] = useState<any>(null);
  const [toast, setToast] = useState('');
  const [saving, setSaving] = useState(false);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  useEffect(() => {
    fetch(`${API}/profile`, { credentials: 'include' })
      .then(r => r.json()).then(setProfile).catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${API}/profile`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        credentials: 'include', body: JSON.stringify(profile),
      });
      if (res.ok) showToast('Profile saved!');
    } catch { showToast('Failed to save'); }
    setSaving(false);
  };

  const handleUpload = async (field: 'avatar' | 'resume', file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const endpoint = field === 'avatar' ? '/profile/upload-avatar' : '/profile/upload-resume';
    try {
      const res = await fetch(`${API}${endpoint}`, { method: 'POST', body: formData, credentials: 'include' });
      if (res.ok) {
        const { url } = await res.json();
        setProfile({ ...profile, [field === 'avatar' ? 'avatarUrl' : 'resumeUrl']: url });
        showToast(`${field === 'avatar' ? 'Avatar' : 'Resume'} uploaded!`);
      }
    } catch { showToast('Upload failed'); }
  };

  if (!profile) return <div className="text-text-muted">Loading...</div>;

  const fields = [
    { key: 'name', label: 'Name', type: 'text' },
    { key: 'tagline', label: 'Tagline', type: 'text' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'location', label: 'Location', type: 'text' },
    { key: 'availabilityStatus', label: 'Availability Status', type: 'text' },
    { key: 'githubUrl', label: 'GitHub URL', type: 'url' },
    { key: 'linkedinUrl', label: 'LinkedIn URL', type: 'url' },
    { key: 'twitterUrl', label: 'Twitter URL', type: 'url' },
  ];

  const numberFields = [
    { key: 'yearsExperience', label: 'Years Experience' },
    { key: 'projectsCompleted', label: 'Projects Completed' },
  ];

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-text-primary">Profile</h1>

      <div className="glass-card p-6 space-y-5">
        {/* Upload buttons & Preview */}
        <div className="flex flex-col md:flex-row items-start gap-8 border-b border-border pb-6 mb-6">
          <div className="flex flex-col items-center gap-4">
            {profile.avatarUrl ? (
              <img src={profile.avatarUrl} alt="Avatar" className="w-24 h-24 rounded-full object-cover border-2 border-accent/50 shadow-lg" />
            ) : (
              <div className="w-24 h-24 rounded-full bg-bg-hover flex items-center justify-center border border-border">
                <User className="w-8 h-8 text-text-muted" />
              </div>
            )}
            <label className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-full bg-bg-tertiary border border-border text-text-secondary cursor-pointer hover:border-accent hover:text-text-primary transition-all">
              <Upload className="w-3.5 h-3.5" /> {profile.avatarUrl ? 'Change Avatar' : 'Upload Avatar'}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleUpload('avatar', e.target.files[0])} />
            </label>
          </div>

          <div className="flex flex-col items-start justify-center h-24 gap-3">
            <h3 className="text-sm font-medium text-text-primary mb-1">Resume Document</h3>
            {profile.resumeUrl ? (
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:underline flex items-center gap-2">
                View Current Resume
              </a>
            ) : (
              <span className="text-sm text-text-muted">No resume uploaded</span>
            )}
            <label className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-full bg-bg-tertiary border border-border text-text-secondary cursor-pointer hover:border-accent hover:text-text-primary transition-all">
              <Upload className="w-3.5 h-3.5" /> {profile.resumeUrl ? 'Update Resume' : 'Upload Resume'}
              <input type="file" accept=".pdf" className="hidden" onChange={(e) => e.target.files?.[0] && handleUpload('resume', e.target.files[0])} />
            </label>
          </div>
        </div>

        {/* Text Fields */}
        {fields.map(({ key, label, type }) => (
          <div key={key}>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">{label}</label>
            <input
              type={type} value={profile[key] || ''}
              onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"
            />
          </div>
        ))}

        {/* Number Fields */}
        <div className="grid grid-cols-2 gap-4">
          {numberFields.map(({ key, label }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">{label}</label>
              <input
                type="number" value={profile[key] || 0}
                onChange={(e) => setProfile({ ...profile, [key]: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"
              />
            </div>
          ))}
        </div>

        {/* Bio */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">Bio</label>
          <textarea
            value={profile.bio || ''} rows={5}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50 resize-none"
          />
        </div>

        <button onClick={handleSave} disabled={saving} className="btn-primary gap-2">
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div className="fixed bottom-6 right-6 z-[60] px-5 py-3 rounded-xl bg-accent text-white text-sm font-medium shadow-lg"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Admin Skills Page — CRUD
'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, Wrench } from 'lucide-react';
interface Skill { id: string; name: string; category: string; proficiency: number; displayOrder: number; }
const empty: Omit<Skill,'id'> = { name:'', category:'FRONTEND', proficiency:80, displayOrder:0 };
export default function AdminSkillsPage() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
  const [items, setItems] = useState<Skill[]>([]);
  const [editing, setEditing] = useState<Partial<Skill>|null>(null);
  const [isNew, setIsNew] = useState(false);
  const [toast, setToast] = useState('');
  const showToast = (m:string) => { setToast(m); setTimeout(()=>setToast(''),3000); };
  const fetchItems = async () => { try { const r = await fetch(`${API}/skills`,{credentials:'include'}); if(r.ok) setItems(await r.json()); } catch{} };
  useEffect(()=>{fetchItems();},[]);
  const handleSave = async () => { if(!editing) return; const method=isNew?'POST':'PUT'; const url=isNew?`${API}/skills`:`${API}/skills/${editing.id}`; try { const r = await fetch(url,{method,headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(editing)}); if(r.ok){showToast(isNew?'Created!':'Updated!');setEditing(null);fetchItems();} } catch{showToast('Failed');} };
  const handleDelete = async (id:string) => { if(!confirm('Delete?')) return; try{await fetch(`${API}/skills/${id}`,{method:'DELETE',credentials:'include'});showToast('Deleted');fetchItems();}catch{} };
  const categories = ['FRONTEND','BACKEND','DATABASE','DEVOPS','TOOLS','OTHER'];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-text-primary">Skills</h1><button onClick={()=>{setEditing(empty);setIsNew(true);}} className="btn-primary text-sm gap-2"><Plus className="w-4 h-4"/>Add</button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item)=>(
          <div key={item.id} className="glass-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3"><Wrench className="w-4 h-4 text-accent"/><div><p className="font-medium text-text-primary text-sm">{item.name}</p><div className="flex items-center gap-2 mt-1"><div className="w-24 h-1.5 rounded-full bg-bg-hover"><div className="h-full rounded-full bg-accent" style={{width:`${item.proficiency}%`}}/></div><span className="text-[10px] text-text-muted">{item.proficiency}%</span></div></div></div>
            <div className="flex gap-1"><button onClick={()=>{setEditing(item);setIsNew(false);}} className="p-1.5 rounded-lg bg-bg-hover text-text-muted hover:text-accent"><Pencil className="w-3.5 h-3.5"/></button><button onClick={()=>handleDelete(item.id)} className="p-1.5 rounded-lg bg-bg-hover text-text-muted hover:text-red-400"><Trash2 className="w-3.5 h-3.5"/></button></div>
          </div>
        ))}
      </div>
      <AnimatePresence>
        {editing&&(<motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setEditing(null)}><motion.div className="glass-card w-full max-w-md p-6 space-y-4" initial={{scale:0.9}} animate={{scale:1}} exit={{scale:0.9}} onClick={e=>e.stopPropagation()}>
          <div className="flex justify-between"><h2 className="text-lg font-bold text-text-primary">{isNew?'New':'Edit'} Skill</h2><button onClick={()=>setEditing(null)}><X className="w-5 h-5 text-text-muted"/></button></div>
          <div><label className="block text-sm font-medium text-text-secondary mb-1">Name</label><input value={editing.name||''} onChange={e=>setEditing({...editing,name:e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"/></div>
          <div><label className="block text-sm font-medium text-text-secondary mb-1">Category</label><select value={editing.category||'FRONTEND'} onChange={e=>setEditing({...editing,category:e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50">{categories.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
          <div><label className="block text-sm font-medium text-text-secondary mb-1">Proficiency ({editing.proficiency||80}%)</label><input type="range" min={0} max={100} value={editing.proficiency||80} onChange={e=>setEditing({...editing,proficiency:parseInt(e.target.value)})} className="w-full accent-accent"/></div>
          <div className="flex gap-3"><button onClick={handleSave} className="btn-primary flex-1 gap-2"><Save className="w-4 h-4"/>Save</button><button onClick={()=>setEditing(null)} className="btn-secondary flex-1">Cancel</button></div>
        </motion.div></motion.div>)}
        {toast&&(<motion.div className="fixed bottom-6 right-6 z-[60] px-5 py-3 rounded-xl bg-accent text-white text-sm font-medium shadow-lg" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}}>{toast}</motion.div>)}
      </AnimatePresence>
    </div>
  );
}

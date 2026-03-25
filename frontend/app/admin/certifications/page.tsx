// Admin Certifications Page — CRUD
'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, Award } from 'lucide-react';
interface Cert { id:string; name:string; issuer:string; date:string; credentialUrl:string; displayOrder:number; }
const empty:Omit<Cert,'id'>={name:'',issuer:'',date:'',credentialUrl:'',displayOrder:0};
export default function AdminCertificationsPage() {
  const API = process.env.NEXT_PUBLIC_API_URL||'http://localhost:5001/api';
  const [items,setItems]=useState<Cert[]>([]);const [editing,setEditing]=useState<Partial<Cert>|null>(null);const [isNew,setIsNew]=useState(false);const [toast,setToast]=useState('');
  const showToast=(m:string)=>{setToast(m);setTimeout(()=>setToast(''),3000);};
  const fetchItems=async()=>{try{const r=await fetch(`${API}/certifications`,{credentials:'include'});if(r.ok)setItems(await r.json());}catch{}};
  useEffect(()=>{fetchItems();},[]);
  const handleSave=async()=>{if(!editing)return;const payload={...editing,date:editing.date?new Date(editing.date).toISOString():undefined};const method=isNew?'POST':'PUT';const url=isNew?`${API}/certifications`:`${API}/certifications/${editing.id}`;try{const r=await fetch(url,{method,headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(payload)});if(r.ok){showToast(isNew?'Created!':'Updated!');setEditing(null);fetchItems();}}catch{showToast('Failed');}};
  const handleDelete=async(id:string)=>{if(!confirm('Delete?'))return;try{await fetch(`${API}/certifications/${id}`,{method:'DELETE',credentials:'include'});showToast('Deleted');fetchItems();}catch{}};
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-text-primary">Certifications</h1><button onClick={()=>{setEditing(empty);setIsNew(true);}} className="btn-primary text-sm gap-2"><Plus className="w-4 h-4"/>Add</button></div>
      <div className="space-y-3">
        {items.map(item=>(
          <div key={item.id} className="glass-card p-5 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0"><Award className="w-5 h-5 text-accent flex-shrink-0"/><div className="min-w-0"><p className="font-semibold text-text-primary truncate">{item.name}</p><p className="text-sm text-text-muted">{item.issuer}</p></div></div>
            <div className="flex gap-2"><button onClick={()=>{setEditing({...item,date:item.date?.split('T')[0]});setIsNew(false);}} className="p-2 rounded-lg bg-bg-hover text-text-muted hover:text-accent"><Pencil className="w-4 h-4"/></button><button onClick={()=>handleDelete(item.id)} className="p-2 rounded-lg bg-bg-hover text-text-muted hover:text-red-400"><Trash2 className="w-4 h-4"/></button></div>
          </div>
        ))}
      </div>
      <AnimatePresence>
        {editing&&(<motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setEditing(null)}><motion.div className="glass-card w-full max-w-lg p-6 space-y-4" initial={{scale:0.9}} animate={{scale:1}} exit={{scale:0.9}} onClick={e=>e.stopPropagation()}>
          <div className="flex justify-between"><h2 className="text-lg font-bold text-text-primary">{isNew?'New':'Edit'} Certification</h2><button onClick={()=>setEditing(null)}><X className="w-5 h-5 text-text-muted"/></button></div>
          {[{k:'name',l:'Name'},{k:'issuer',l:'Issuer'},{k:'credentialUrl',l:'Credential URL'}].map(({k,l})=>(<div key={k}><label className="block text-sm font-medium text-text-secondary mb-1">{l}</label><input value={(editing as any)[k]||''} onChange={e=>setEditing({...editing,[k]:e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"/></div>))}
          <div><label className="block text-sm font-medium text-text-secondary mb-1">Date</label><input type="date" value={editing.date||''} onChange={e=>setEditing({...editing,date:e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"/></div>
          <div className="flex gap-3"><button onClick={handleSave} className="btn-primary flex-1 gap-2"><Save className="w-4 h-4"/>Save</button><button onClick={()=>setEditing(null)} className="btn-secondary flex-1">Cancel</button></div>
        </motion.div></motion.div>)}
        {toast&&(<motion.div className="fixed bottom-6 right-6 z-[60] px-5 py-3 rounded-xl bg-accent text-white text-sm font-medium shadow-lg" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}}>{toast}</motion.div>)}
      </AnimatePresence>
    </div>
  );
}

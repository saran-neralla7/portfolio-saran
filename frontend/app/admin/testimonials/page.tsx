// Admin Testimonials + Hero + Settings — Combined simple pages
'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, MessageSquareQuote } from 'lucide-react';
interface Test { id:string; name:string; role:string; company:string; quote:string; display:boolean; displayOrder:number; }
const empty:Omit<Test,'id'>={name:'',role:'',company:'',quote:'',display:true,displayOrder:0};
export default function AdminTestimonialsPage() {
  const API=process.env.NEXT_PUBLIC_API_URL||'http://localhost:5001/api';
  const [items,setItems]=useState<Test[]>([]);const [editing,setEditing]=useState<Partial<Test>|null>(null);const [isNew,setIsNew]=useState(false);const [toast,setToast]=useState('');
  const showToast=(m:string)=>{setToast(m);setTimeout(()=>setToast(''),3000);};
  const fetchItems=async()=>{try{const r=await fetch(`${API}/testimonials/all`,{credentials:'include'});if(r.ok)setItems(await r.json());else{const r2=await fetch(`${API}/testimonials`);if(r2.ok)setItems(await r2.json());}}catch{}};
  useEffect(()=>{fetchItems();},[]);
  const handleSave=async()=>{if(!editing)return;const method=isNew?'POST':'PUT';const url=isNew?`${API}/testimonials`:`${API}/testimonials/${editing.id}`;try{const r=await fetch(url,{method,headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(editing)});if(r.ok){showToast(isNew?'Created!':'Updated!');setEditing(null);fetchItems();}}catch{showToast('Failed');}};
  const handleDelete=async(id:string)=>{if(!confirm('Delete?'))return;try{await fetch(`${API}/testimonials/${id}`,{method:'DELETE',credentials:'include'});showToast('Deleted');fetchItems();}catch{}};
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-text-primary">Testimonials</h1><button onClick={()=>{setEditing(empty);setIsNew(true);}} className="btn-primary text-sm gap-2"><Plus className="w-4 h-4"/>Add</button></div>
      <div className="space-y-3">
        {items.map(item=>(
          <div key={item.id} className="glass-card p-5 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0"><MessageSquareQuote className="w-5 h-5 text-accent flex-shrink-0"/><div className="min-w-0"><p className="font-semibold text-text-primary truncate">{item.name}</p><p className="text-sm text-text-muted truncate">{item.role} at {item.company}</p></div>{!item.display&&<span className="px-2 py-0.5 rounded text-[10px] bg-bg-hover text-text-muted">Hidden</span>}</div>
            <div className="flex gap-2"><button onClick={()=>{setEditing(item);setIsNew(false);}} className="p-2 rounded-lg bg-bg-hover text-text-muted hover:text-accent"><Pencil className="w-4 h-4"/></button><button onClick={()=>handleDelete(item.id)} className="p-2 rounded-lg bg-bg-hover text-text-muted hover:text-red-400"><Trash2 className="w-4 h-4"/></button></div>
          </div>
        ))}
      </div>
      <AnimatePresence>
        {editing&&(<motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setEditing(null)}><motion.div className="glass-card w-full max-w-lg p-6 space-y-4" initial={{scale:0.9}} animate={{scale:1}} exit={{scale:0.9}} onClick={e=>e.stopPropagation()}>
          <div className="flex justify-between"><h2 className="text-lg font-bold text-text-primary">{isNew?'New':'Edit'} Testimonial</h2><button onClick={()=>setEditing(null)}><X className="w-5 h-5 text-text-muted"/></button></div>
          {[{k:'name',l:'Name'},{k:'role',l:'Role'},{k:'company',l:'Company'}].map(({k,l})=>(<div key={k}><label className="block text-sm font-medium text-text-secondary mb-1">{l}</label><input value={(editing as any)[k]||''} onChange={e=>setEditing({...editing,[k]:e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50"/></div>))}
          <div><label className="block text-sm font-medium text-text-secondary mb-1">Quote</label><textarea value={editing.quote||''} onChange={e=>setEditing({...editing,quote:e.target.value})} rows={4} className="w-full px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50 resize-none"/></div>
          <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={editing.display??true} onChange={e=>setEditing({...editing,display:e.target.checked})} className="w-4 h-4 rounded"/><span className="text-sm text-text-secondary">Show on portfolio</span></label>
          <div className="flex gap-3"><button onClick={handleSave} className="btn-primary flex-1 gap-2"><Save className="w-4 h-4"/>Save</button><button onClick={()=>setEditing(null)} className="btn-secondary flex-1">Cancel</button></div>
        </motion.div></motion.div>)}
        {toast&&(<motion.div className="fixed bottom-6 right-6 z-[60] px-5 py-3 rounded-xl bg-accent text-white text-sm font-medium shadow-lg" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}}>{toast}</motion.div>)}
      </AnimatePresence>
    </div>
  );
}

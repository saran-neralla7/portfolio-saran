// ───────────────────────────────────────────────────────
// Admin Messages Page — Contact Form Inbox
// ───────────────────────────────────────────────────────

'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen, Trash2, Clock } from 'lucide-react';

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export default function AdminMessagesPage() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
  const [messages, setMessages] = useState<Message[]>([]);
  const [selected, setSelected] = useState<Message | null>(null);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchMessages = async () => {
    try {
      const res = await fetch(`${API}/contact`, { credentials: 'include' });
      if (res.ok) setMessages(await res.json());
    } catch {}
  };

  useEffect(() => { fetchMessages(); }, []);

  const markAsRead = async (id: string) => {
    try {
      await fetch(`${API}/contact/${id}/read`, { method: 'PUT', credentials: 'include' });
      fetchMessages();
    } catch {}
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    try {
      await fetch(`${API}/contact/${id}`, { method: 'DELETE', credentials: 'include' });
      showToast('Message deleted');
      if (selected?.id === id) setSelected(null);
      fetchMessages();
    } catch {}
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Messages</h1>
        <p className="text-text-muted text-sm mt-1">
          {messages.filter(m => !m.read).length} unread messages
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Message List */}
        <div className="lg:col-span-2 space-y-2 max-h-[70vh] overflow-y-auto">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              layout
              onClick={() => { setSelected(msg); if (!msg.read) markAsRead(msg.id); }}
              className={`glass-card p-4 cursor-pointer transition-all duration-200
                ${selected?.id === msg.id ? 'border-accent/30' : ''} 
                ${!msg.read ? 'border-l-2 border-l-accent' : ''}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {msg.read ? (
                      <MailOpen className="w-4 h-4 text-text-muted flex-shrink-0" />
                    ) : (
                      <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                    )}
                    <p className={`text-sm font-semibold truncate ${msg.read ? 'text-text-secondary' : 'text-text-primary'}`}>
                      {msg.name}
                    </p>
                  </div>
                  <p className="text-xs text-text-muted truncate mt-1 ml-6">{msg.message}</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); deleteMessage(msg.id); }}
                  className="p-1.5 rounded-lg text-text-muted hover:text-red-400 hover:bg-red-400/10 transition-colors flex-shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
          {messages.length === 0 && (
            <p className="text-text-muted text-center py-12 text-sm">No messages yet.</p>
          )}
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-3">
          {selected ? (
            <motion.div
              key={selected.id}
              className="glass-card p-6 space-y-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold text-text-primary">{selected.name}</h2>
                  <a href={`mailto:${selected.email}`} className="text-sm text-accent hover:underline">
                    {selected.email}
                  </a>
                </div>
                <div className="flex items-center gap-1 text-text-muted text-xs">
                  <Clock className="w-3 h-3" />
                  {formatDate(selected.createdAt)}
                </div>
              </div>
              <div className="h-px bg-border" />
              <p className="text-text-secondary text-sm leading-relaxed whitespace-pre-wrap">
                {selected.message}
              </p>

              <div className="flex gap-3 pt-2">
                <a
                  href={`mailto:${selected.email}`}
                  className="btn-primary text-sm gap-2"
                >
                  <Mail className="w-4 h-4" /> Reply via Email
                </a>
                <button
                  onClick={() => deleteMessage(selected.id)}
                  className="btn-secondary text-sm gap-2 text-red-400 border-red-400/20 hover:bg-red-400/10"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="glass-card p-12 text-center text-text-muted">
              <Mail className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p className="text-sm">Select a message to read</p>
            </div>
          )}
        </div>
      </div>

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

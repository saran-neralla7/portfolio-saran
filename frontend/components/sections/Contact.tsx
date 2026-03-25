// ───────────────────────────────────────────────────────
// Contact Section — Form + social links + availability
// ───────────────────────────────────────────────────────

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Twitter, MapPin, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const socials = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/saranneralla' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/saranneralla' },
    { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/saranneralla' },
  ];

  return (
    <section id="contact" className="py-32 md:py-40 relative bg-bg-secondary">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left side — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
              Contact
            </p>
            <h2 className="text-section mb-6">
              Let&apos;s build<br />
              <span className="text-text-secondary">something great.</span>
            </h2>
            <p className="text-text-secondary text-subtitle mb-8">
              Have a project in mind? I&apos;d love to hear about it. Drop me a message
              and I&apos;ll get back to you as soon as possible.
            </p>

            {/* Location + Availability */}
            <div className="flex flex-col gap-4 mb-10">
              <div className="flex items-center gap-3 text-text-secondary">
                <MapPin className="w-4 h-4 text-accent" />
                <span className="text-sm">India</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                </span>
                <span className="text-sm text-green-400 font-medium">Open to work</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-bg-tertiary border border-border flex items-center justify-center
                             text-text-muted hover:text-accent hover:border-accent/30 hover:shadow-lg hover:shadow-accent/10
                             transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right side — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-text-secondary mb-2">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-bg-tertiary border border-border text-text-primary
                             placeholder:text-text-muted text-sm focus:outline-none focus:border-accent/50
                             focus:ring-1 focus:ring-accent/20 transition-all duration-300"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-text-secondary mb-2">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-bg-tertiary border border-border text-text-primary
                             placeholder:text-text-muted text-sm focus:outline-none focus:border-accent/50
                             focus:ring-1 focus:ring-accent/20 transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-text-secondary mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full px-4 py-3.5 rounded-xl bg-bg-tertiary border border-border text-text-primary
                             placeholder:text-text-muted text-sm focus:outline-none focus:border-accent/50
                             focus:ring-1 focus:ring-accent/20 transition-all duration-300 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {status === 'sending' ? (
                  'Sending...'
                ) : status === 'sent' ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </motion.button>

              {status === 'error' && (
                <p className="text-red-400 text-sm text-center">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

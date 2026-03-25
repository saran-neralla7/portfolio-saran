// ───────────────────────────────────────────────────────
// Footer — Minimal dark footer with gradient line
// ───────────────────────────────────────────────────────

'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative pt-1 pb-8 bg-bg-primary">
      {/* Gradient line */}
      <div className="gradient-line mb-12" />

      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo / Name */}
          <motion.a
            href="#hero"
            className="text-xl font-bold text-text-primary hover:text-accent transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
          >
            SN<span className="text-accent">.</span>
          </motion.a>

          {/* Nav links */}
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-text-muted hover:text-text-primary transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-xs text-text-muted flex items-center gap-1.5">
            &copy; {year} Saran Neralla. Built with
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}

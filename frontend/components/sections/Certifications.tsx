// ───────────────────────────────────────────────────────
// Certifications Section — Badge-style cards
// ───────────────────────────────────────────────────────

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const fallbackCertifications = [
  {
    id: '1',
    name: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Aug 2023',
    credentialUrl: '#',
  },
  {
    id: '2',
    name: 'Meta Front-End Developer',
    issuer: 'Meta (via Coursera)',
    date: 'Mar 2023',
    credentialUrl: '#',
  },
  {
    id: '3',
    name: 'JavaScript Algorithms & Data Structures',
    issuer: 'freeCodeCamp',
    date: 'Nov 2022',
    credentialUrl: '#',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Certifications() {
  const [certifications, setCertifications] = useState<any[]>(fallbackCertifications);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/certifications`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const formatted = data.map(cert => {
            let dateStr = cert.date;
            try {
              dateStr = new Date(cert.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
            } catch(e) {}
            return { ...cert, date: dateStr };
          });
          setCertifications(formatted);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <section id="certifications" className="py-32 md:py-40 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
            Certifications
          </p>
          <h2 className="text-section">
            Credentials &<br />
            <span className="text-text-secondary">achievements.</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="glass-card p-6 group hover:border-accent/20 transition-all duration-300 flex flex-col"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-5">
                <Award className="w-7 h-7 text-accent" />
              </div>

              <h3 className="text-base font-bold text-text-primary mb-1 group-hover:text-accent transition-colors duration-300">
                {cert.name}
              </h3>
              <p className="text-sm text-text-secondary mb-1">
                {cert.issuer}
              </p>
              <p className="text-xs text-text-muted mb-4">
                {cert.date}
              </p>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center gap-1.5 text-xs text-accent hover:text-accent-hover transition-colors duration-300"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  View Credential
                </a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

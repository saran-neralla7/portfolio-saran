// ───────────────────────────────────────────────────────
// Experience / Timeline Section
// Animated vertical timeline with alternating cards
// ───────────────────────────────────────────────────────

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const fallbackExperiences = [
  {
    id: '1',
    company: 'Tech Startup',
    role: 'Full Stack Developer',
    startDate: 'Jun 2023',
    endDate: 'Present',
    description: 'Leading development of scalable web applications using React, Node.js, and PostgreSQL. Architecting microservices, implementing CI/CD pipelines, and mentoring junior developers. Reduced page load times by 40%.',
  },
  {
    id: '2',
    company: 'Digital Agency',
    role: 'Frontend Developer',
    startDate: 'Jan 2022',
    endDate: 'May 2023',
    description: 'Built responsive, accessible web interfaces for enterprise clients using React and TypeScript. Implemented complex animations with GSAP and Framer Motion. Collaborated with design teams for pixel-perfect UIs.',
  },
  {
    id: '3',
    company: 'Freelance',
    role: 'Web Developer',
    startDate: 'Mar 2021',
    endDate: 'Dec 2021',
    description: 'Delivered 10+ client projects from landing pages to full-stack applications. Specialized in modern JavaScript frameworks, responsive design, and API integrations.',
  },
];

export default function Experience() {
  const [experiences, setExperiences] = useState<any[]>(fallbackExperiences);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/experience`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          // Format dates for display
          const formatted = data.map(exp => {
             const formatMonthYear = (dateStr: string) => {
               if (!dateStr) return 'Present';
               try {
                 const d = new Date(dateStr);
                 return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
               } catch(e) { return dateStr; }
             };
             return {
               ...exp,
               startDate: formatMonthYear(exp.startDate),
               endDate: exp.endDate ? formatMonthYear(exp.endDate) : 'Present'
             };
          });
          setExperiences(formatted);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <section id="experience" className="py-32 md:py-40 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
            Experience
          </p>
          <h2 className="text-section">
            Where I&apos;ve<br />
            <span className="text-text-secondary">made an impact.</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent/50 via-border to-transparent" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className={`relative flex flex-col md:flex-row items-start mb-16 last:mb-0
                ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-bg-primary z-10 shadow-lg shadow-accent/30" />

              {/* Card */}
              <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                <div className="glass-card p-6 hover:border-accent/20 transition-all duration-300 group">
                  <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-text-primary group-hover:text-accent transition-colors duration-300">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-accent font-medium">{exp.company}</p>
                    </div>
                  </div>
                  <p className="text-xs text-text-muted font-medium mb-3 uppercase tracking-wider">
                    {exp.startDate} — {exp.endDate}
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

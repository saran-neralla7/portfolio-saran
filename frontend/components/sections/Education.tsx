// ───────────────────────────────────────────────────────
// Education Section — Card grid with shimmer animation
// ───────────────────────────────────────────────────────

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const fallbackEducations = [
  {
    id: '1',
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'GVP College of Engineering',
    year: '2024',
    grade: '8.5 CGPA',
  },
  {
    id: '2',
    degree: 'Intermediate (MPC)',
    institution: 'Sri Chaitanya Junior College',
    year: '2020',
    grade: '95%',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Education() {
  const [educations, setEducations] = useState<any[]>(fallbackEducations);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/education`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setEducations(data);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <section id="education" className="py-32 md:py-40 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
            Education
          </p>
          <h2 className="text-section">
            Academic<br />
            <span className="text-text-secondary">foundation.</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {educations.map((edu) => (
            <motion.div
              key={edu.id}
              variants={itemVariants}
              className="glass-card shimmer p-8 group hover:border-accent/20 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-primary mb-1 group-hover:text-accent transition-colors duration-300">
                    {edu.degree}
                  </h3>
                  <p className="text-accent font-medium text-sm mb-2">
                    {edu.institution}
                  </p>
                  <div className="flex items-center gap-4 text-text-muted text-sm">
                    <span>{edu.year}</span>
                    {edu.grade && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-text-muted" />
                        <span>{edu.grade}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

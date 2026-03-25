// ───────────────────────────────────────────────────────
// About Section — Bio, stat counters, skill badges
// ───────────────────────────────────────────────────────

'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

// ── Animated Counter ─────────────────────────────
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

// ── Default Stats Data ──────────────────────────
const defaultStats = [
  { id: 'exp', label: 'Years Experience', value: 0, suffix: '+' },
  { id: 'proj', label: 'Projects Completed', value: 0, suffix: '+' },
  { id: 'tech', label: 'Technologies', value: 0, suffix: '+' },
  { id: 'coffee', label: 'Cups of Coffee', value: 500, suffix: '+' },
];

const defaultSkills = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Express',
  'PostgreSQL', 'MongoDB', 'Tailwind CSS', 'Docker', 'Git',
  'Three.js', 'Framer Motion', 'Prisma', 'AWS', 'Python',
];

// ── Container variants ──────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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

export default function About() {
  const [profile, setProfile] = useState<any>(null);
  const [skillsList, setSkillsList] = useState<string[]>(defaultSkills);
  const [dynamicStats, setDynamicStats] = useState(defaultStats);

  useEffect(() => {
    // Fetch Profile
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/profile`)
      .then(res => res.json())
      .then(data => {
        if (data && !data.error) {
          setProfile(data);
          setDynamicStats(prev => prev.map(stat => {
            if (stat.id === 'exp') return { ...stat, value: data.yearsExperience || 0 };
            if (stat.id === 'proj') return { ...stat, value: data.projectsCompleted || 0 };
            return stat;
          }));
        }
      })
      .catch(console.error);

    // Fetch Skills
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/skills`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setSkillsList(data.map((s: any) => s.name));
          setDynamicStats(prev => prev.map(stat => {
             if (stat.id === 'tech') return { ...stat, value: data.length };
             return stat;
          }));
        }
      })
      .catch(console.error);
  }, []);

  return (
    <section id="about" className="py-32 md:py-40 relative">
      <div className="section-container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-16">
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
              About Me
            </p>
            <h2 className="text-section mb-8">
              Crafting digital experiences<br />
              <span className="text-text-secondary">that make a difference.</span>
            </h2>
          </motion.div>

          {/* Bio & Avatar */}
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start mb-20">
            {profile?.avatarUrl && (
              <motion.div variants={itemVariants} className="flex-shrink-0 relative group w-40 h-40 md:w-56 md:h-56 lg:w-64 lg:h-64">
                <div className="absolute inset-0 bg-accent rounded-3xl rotate-3 scale-105 opacity-20 group-hover:rotate-6 transition-transform duration-500" />
                <img 
                  src={profile.avatarUrl} 
                  alt="Profile" 
                  className="w-full h-full rounded-3xl object-cover relative z-10 border border-border shadow-2xl transition-transform duration-500 group-hover:-translate-y-2"
                />
              </motion.div>
            )}
            
            <motion.div variants={itemVariants} className="flex-1 flex flex-col justify-center min-h-[160px] md:min-h-[224px] lg:min-h-[256px]">
              <p className="text-subtitle text-text-secondary max-w-3xl leading-relaxed">
                {profile?.bio || (
                  <>
                    I&apos;m a passionate full-stack developer who loves building elegant, scalable
                    web applications. With a strong foundation in modern JavaScript frameworks and
                    cloud technologies, I turn complex problems into simple, beautiful, and intuitive
                    solutions. When I&apos;m not coding, you&apos;ll find me exploring new technologies,
                    contributing to open source, or sipping a perfectly brewed coffee.
                  </>
                )}
              </p>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          >
            {dynamicStats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card p-6 text-center group hover:border-accent/30 transition-all duration-300"
              >
                <div className="text-4xl md:text-5xl font-bold text-gradient-accent mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-text-muted text-sm font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Skills */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-6 text-text-primary">
              Technologies I work with
            </h3>
            <div className="flex flex-wrap gap-3">
              {skillsList.map((skill, index) => (
                <motion.span
                  key={skill}
                  className="badge-glow"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  whileHover={{ scale: 1.1 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

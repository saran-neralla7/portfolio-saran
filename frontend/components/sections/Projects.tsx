// ───────────────────────────────────────────────────────
// Projects Section — Filterable cards with 3D tilt effect
// ───────────────────────────────────────────────────────

'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

// ── Placeholder project data (used when backend offline) ─
const fallbackProjects = [
  {
    id: '1',
    title: 'Momentum OS',
    description: 'A premium Progressive Web App combining habit tracking and expense management with Apple-inspired design and offline-first architecture.',
    category: 'FULLSTACK',
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'PWA'],
    imageUrl: null,
    githubUrl: '#',
    liveUrl: '#',
    featured: true,
  },
  {
    id: '2',
    title: 'CO-PO Attainment System',
    description: 'Enterprise-grade academic management system with role-based admin dashboard, batch processing, and automated report generation.',
    category: 'FULLSTACK',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js'],
    imageUrl: null,
    githubUrl: '#',
    liveUrl: '#',
    featured: true,
  },
  {
    id: '3',
    title: 'Jarvis AI Assistant',
    description: 'Voice-controlled AI assistant with real-time speech recognition, text-to-speech, web search integration, and futuristic glassmorphic UI.',
    category: 'FULLSTACK',
    techStack: ['React', 'Node.js', 'OpenAI API', 'Web Speech API'],
    imageUrl: null,
    githubUrl: '#',
    liveUrl: '#',
    featured: true,
  },
  {
    id: '4',
    title: 'Portfolio Website',
    description: 'Cinematic Apple-inspired portfolio with 3D elements, GSAP scroll animations, and a full CMS admin panel. 95+ Lighthouse score.',
    category: 'FRONTEND',
    techStack: ['Next.js 14', 'Three.js', 'GSAP', 'Framer Motion'],
    imageUrl: null,
    githubUrl: '#',
    liveUrl: '#',
    featured: false,
  },
  {
    id: '5',
    title: 'DevConnect API',
    description: 'Robust RESTful API for a developer social network with JWT auth, profile management, and real-time notifications.',
    category: 'BACKEND',
    techStack: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker'],
    imageUrl: null,
    githubUrl: '#',
    liveUrl: '#',
    featured: false,
  },
  {
    id: '6',
    title: 'E-Commerce Dashboard',
    description: 'Dark-themed admin dashboard with real-time analytics, inventory management, and interactive charts.',
    category: 'FRONTEND',
    techStack: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS'],
    imageUrl: null,
    githubUrl: '#',
    liveUrl: '#',
    featured: false,
  },
];

const categories = ['All', 'FULLSTACK', 'FRONTEND', 'BACKEND'] as const;
const categoryLabels: Record<string, string> = {
  All: 'All',
  FULLSTACK: 'Full Stack',
  FRONTEND: 'Frontend',
  BACKEND: 'Backend',
};

// ── 3D Tilt Card ─────────────────────────────────
function ProjectCard({ project, index }: { project: any; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        ref={cardRef}
        className="glass-card overflow-hidden group transition-all duration-300 ease-out"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Project image OR placeholder */}
        <div className="h-48 bg-gradient-to-br from-bg-hover to-bg-tertiary flex items-center justify-center relative overflow-hidden">
          {project.imageUrl ? (
            <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <span className="text-6xl font-bold text-text-muted/10">
              {project.title.charAt(0)}
            </span>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-card/90 to-transparent z-10" />
          {project.featured && (
            <span className="absolute top-3 right-3 z-20 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-accent text-white shadow-lg">
              Featured
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 text-text-primary group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-3">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.techStack?.map((tech: string) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-bg-hover text-text-muted border border-border"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-text-muted hover:text-text-primary transition-colors duration-300"
              >
                <Github className="w-4 h-4" />
                Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-text-muted hover:text-accent transition-colors duration-300"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [projects, setProjects] = useState<any[]>(fallbackProjects);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/projects`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          // Parse techStack JSON string for SQLite fallback
          const parsedData = data.map(p => {
            let parsedTechStack = [];
            if (p.techStack) {
              try {
                parsedTechStack = typeof p.techStack === 'string' ? JSON.parse(p.techStack) : p.techStack;
              } catch(e) {}
            }
            return { ...p, techStack: parsedTechStack };
          });
          setProjects(parsedData);
        }
      })
      .catch(console.error);
  }, []);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-32 md:py-40 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
            Projects
          </p>
          <h2 className="text-section mb-8">
            Selected work<br />
            <span className="text-text-secondary">I&apos;m proud of.</span>
          </h2>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${activeFilter === cat
                    ? 'bg-accent text-white shadow-lg shadow-accent/20'
                    : 'bg-bg-tertiary text-text-secondary hover:text-text-primary border border-border hover:border-border-hover'
                  }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

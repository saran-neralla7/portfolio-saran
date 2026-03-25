// ───────────────────────────────────────────────────────
// Tech Stack Section — Infinite scrolling marquee
// ───────────────────────────────────────────────────────

'use client';

import { motion } from 'framer-motion';

// Tech stack icons (using text-based representation with colored badges)
const techRow1 = [
  { name: 'React', color: '#61DAFB' },
  { name: 'Next.js', color: '#ffffff' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Node.js', color: '#339933' },
  { name: 'Express', color: '#ffffff' },
  { name: 'PostgreSQL', color: '#4169E1' },
  { name: 'MongoDB', color: '#47A248' },
  { name: 'Prisma', color: '#2D3748' },
  { name: 'Tailwind CSS', color: '#06B6D4' },
  { name: 'Docker', color: '#2496ED' },
];

const techRow2 = [
  { name: 'Git', color: '#F05032' },
  { name: 'Python', color: '#3776AB' },
  { name: 'Redis', color: '#DC382D' },
  { name: 'AWS', color: '#FF9900' },
  { name: 'Vercel', color: '#ffffff' },
  { name: 'Three.js', color: '#ffffff' },
  { name: 'Framer Motion', color: '#FF0050' },
  { name: 'GSAP', color: '#88CE02' },
  { name: 'Figma', color: '#F24E1E' },
  { name: 'VS Code', color: '#007ACC' },
];

function TechIcon({ name, color }: { name: string; color: string }) {
  return (
    <div
      className="flex-shrink-0 flex items-center gap-3 px-6 py-3 mx-3 rounded-xl
                 bg-bg-tertiary/50 border border-border hover:border-border-hover
                 transition-all duration-300 group cursor-default"
    >
      <div
        className="w-3 h-3 rounded-full transition-all duration-300 group-hover:shadow-lg"
        style={{
          backgroundColor: color,
          boxShadow: `0 0 0 rgba(${color}, 0)`,
        }}
      />
      <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors duration-300 whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

function MarqueeRow({ techs, reverse = false }: { techs: typeof techRow1; reverse?: boolean }) {
  const duplicated = [...techs, ...techs];

  return (
    <div className="flex overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className={`flex ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ willChange: 'transform' }}
      >
        {duplicated.map((tech, index) => (
          <TechIcon key={`${tech.name}-${index}`} name={tech.name} color={tech.color} />
        ))}
      </motion.div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-32 md:py-40 relative overflow-hidden">
      <div className="section-container mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
            Tech Stack
          </p>
          <h2 className="text-section">
            Tools & technologies<br />
            <span className="text-text-secondary">I build with.</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee rows */}
      <div className="space-y-4">
        <MarqueeRow techs={techRow1} />
        <MarqueeRow techs={techRow2} reverse />
      </div>
    </section>
  );
}

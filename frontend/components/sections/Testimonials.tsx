// ───────────────────────────────────────────────────────
// Testimonials Section — Horizontal scroll carousel
// ───────────────────────────────────────────────────────

'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const fallbackTestimonials = [
  {
    id: '1',
    name: 'Alex Johnson',
    role: 'Engineering Manager',
    company: 'TechCorp',
    quote: "Saran is one of the most talented developers I've worked with. His attention to detail and ability to deliver complex features ahead of schedule is remarkable. He elevated our entire frontend architecture.",
  },
  {
    id: '2',
    name: 'Priya Sharma',
    role: 'Product Designer',
    company: 'DesignStudio',
    quote: "Working with Saran was a breath of fresh air. He has an exceptional eye for translating designs into pixel-perfect, performant interfaces. His animations bring designs to life in ways I never imagined.",
  },
  {
    id: '3',
    name: 'Michael Chen',
    role: 'CTO',
    company: 'StartupXYZ',
    quote: "Saran built our entire backend infrastructure from scratch. His code is clean, well-documented, and scalable. He thinks about edge cases before they become problems. A true 10x developer.",
  },
];

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [testimonials, setTestimonials] = useState<any[]>(fallbackTestimonials);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/testimonials`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setTestimonials(data);
        }
      })
      .catch(console.error);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="testimonials" className="py-32 md:py-40 relative">
      <div className="section-container mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
              Testimonials
            </p>
            <h2 className="text-section">
              Kind words from<br />
              <span className="text-text-secondary">people I&apos;ve worked with.</span>
            </h2>
          </div>

          {/* Navigation arrows */}
          <div className="flex gap-3">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center
                         text-text-muted hover:text-text-primary hover:border-border-hover
                         transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center
                         text-text-muted hover:text-text-primary hover:border-border-hover
                         transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide px-6 md:px-8 lg:px-12 pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            className="flex-shrink-0 w-[85vw] md:w-[45vw] lg:w-[35vw] snap-center"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass-card p-8 h-full flex flex-col hover:border-accent/20 transition-all duration-300">
              <Quote className="w-8 h-8 text-accent/40 mb-6" />

              <p className="text-text-secondary text-base leading-relaxed mb-8 flex-grow italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                {/* Avatar placeholder */}
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm">
                  {testimonial.name.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <div>
                  <p className="text-text-primary font-semibold text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-text-muted text-xs">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

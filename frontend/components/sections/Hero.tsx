// ───────────────────────────────────────────────────────
// Hero Section — Full-screen cinematic hero
// 3D rotating geometry, typing animation, particles, CTAs
// ───────────────────────────────────────────────────────

'use client';

import { useEffect, useState, useRef, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { ChevronDown } from 'lucide-react';

// ── 3D Geometry Component ────────────────────────
function HeroGeometry() {
  const meshRef = useRef<any>(null);

  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={2.2}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#0071e3"
          emissive="#0071e3"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
          distort={0.3}
          speed={1.5}
          wireframe
        />
      </mesh>
      <mesh scale={1.8}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#0071e3"
          emissive="#0055b0"
          emissiveIntensity={0.15}
          roughness={0.4}
          metalness={0.6}
          distort={0.2}
          speed={2}
          transparent
          opacity={0.15}
        />
      </mesh>
    </Float>
  );
}

// ── Particle Background ─────────────────────────
function ParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[2px] h-[2px] bg-white/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.6, 0.1],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// ── Typing Animation Hook ────────────────────────
function useTypeWriter(words: string[], speed = 100, pause = 2000) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;

    const currentWord = words[wordIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.slice(0, text.length + 1));
        if (text.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), pause);
        }
      } else {
        setText(currentWord.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [text, wordIndex, isDeleting, words, speed, pause]);

  return text;
}

// ── Hero Section ─────────────────────────────────
export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [roles, setRoles] = useState(['Full Stack Developer', 'Problem Solver', 'Builder', 'Open Source Enthusiast']);
  const [heroData, setHeroData] = useState<any>(null);
  
  const typedText = useTypeWriter(roles, 80, 2000);

  useEffect(() => {
    setMounted(true);
    
    // Fetch dynamic hero data
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/hero`)
      .then(res => res.json())
      .then(data => {
        if (data && !data.error) {
          setHeroData(data);
          if (data.roles) {
            try {
              const parsed = typeof data.roles === 'string' ? JSON.parse(data.roles) : data.roles;
              if (Array.isArray(parsed) && parsed.length > 0) {
                setRoles(parsed);
              }
            } catch (e) {
              console.error('Failed to parse roles', e);
            }
          }
        }
      })
      .catch(err => console.error('Failed to fetch hero data', err));
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-bg-primary to-bg-primary" />

      {/* Particles */}
      <ParticleField />

      {/* 3D Canvas */}
      <div className="absolute right-0 top-0 w-full h-full opacity-60 md:opacity-80">
        {mounted && (
          <Suspense fallback={null}>
            <Canvas
              camera={{ position: [0, 0, 5], fov: 45 }}
              className="!absolute inset-0"
              dpr={[1, 1.5]}
            >
              <ambientLight intensity={0.3} />
              <pointLight position={[10, 10, 10]} intensity={0.8} color="#0071e3" />
              <pointLight position={[-10, -10, -5]} intensity={0.3} color="#ffffff" />
              <HeroGeometry />
            </Canvas>
          </Suspense>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 section-container text-center md:text-left md:max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-text-secondary text-lg md:text-xl mb-4 font-light tracking-wide">
            {heroData?.greeting || "Hi, I'm"}
          </p>
        </motion.div>

        <motion.h1
          className="text-hero mb-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-gradient">{heroData?.name || "Saran Neralla"}</span>
        </motion.h1>

        <motion.div
          className="h-12 md:h-14 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xl md:text-2xl text-text-secondary font-light">
            {typedText}
            <span className="animate-pulse text-accent">|</span>
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <a href="#projects" className="btn-primary">
            {heroData?.ctaPrimaryText || "View My Work"}
          </a>
          <a href="#contact" className="btn-secondary">
            {heroData?.ctaSecondaryText || "Contact Me"}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="w-6 h-6 text-text-muted" />
      </motion.div>
    </section>
  );
}

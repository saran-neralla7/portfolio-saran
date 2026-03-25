// ───────────────────────────────────────────────────────
// Database Seed — Saran Neralla Portfolio
// Populates all tables with realistic placeholder data
// ───────────────────────────────────────────────────────

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ── Admin ────────────────────────────────────────
  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || 'changeme123',
    12
  );

  await prisma.admin.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@saranneralla.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@saranneralla.com',
      password: hashedPassword,
      name: 'Saran Neralla',
    },
  });
  console.log('  ✓ Admin user created');

  // ── Profile ──────────────────────────────────────
  const existingProfile = await prisma.profile.findFirst();
  if (!existingProfile) {
    await prisma.profile.create({
      data: {
        name: 'Saran Neralla',
        tagline: 'Full Stack Developer',
        bio: 'I\'m a passionate full-stack developer who loves building elegant, scalable web applications. With a strong foundation in modern JavaScript frameworks and cloud technologies, I turn complex problems into simple, beautiful, and intuitive solutions. When I\'m not coding, you\'ll find me exploring new technologies, contributing to open source, or sipping a perfectly brewed coffee.',
        location: 'India',
        availabilityStatus: 'Open to work',
        yearsExperience: 3,
        projectsCompleted: 20,
        githubUrl: 'https://github.com/saranneralla',
        linkedinUrl: 'https://linkedin.com/in/saranneralla',
        twitterUrl: 'https://twitter.com/saranneralla',
        email: 'hello@saranneralla.com',
      },
    });
  }
  console.log('  ✓ Profile created');

  // ── Hero Content ─────────────────────────────────
  const existingHero = await prisma.heroContent.findFirst();
  if (!existingHero) {
    await prisma.heroContent.create({
      data: {
        greeting: "Hi, I'm",
        name: 'Saran Neralla',
        roles: JSON.stringify(['Full Stack Developer', 'Problem Solver', 'Builder', 'Open Source Enthusiast']),
        ctaPrimaryText: 'View My Work',
        ctaSecondaryText: 'Contact Me',
      },
    });
  }
  console.log('  ✓ Hero content created');

  // ── Projects ─────────────────────────────────────
  const projects = [
    {
      title: 'Momentum OS',
      description: 'A premium Progressive Web App combining habit tracking and expense management. Built with a sleek Apple-inspired design, real-time sync, and offline-first architecture. Features advanced data visualization and smooth micro-animations.',
      category: 'FULLSTACK',
      techStack: JSON.stringify(['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'PWA']),
      featured: true,
      displayOrder: 1,
    },
    {
      title: 'CO-PO Attainment System',
      description: 'Enterprise-grade academic management system for calculating Course Outcome and Program Outcome attainments. Full admin dashboard with role-based access, batch processing, and automated report generation.',
      category: 'FULLSTACK',
      techStack: JSON.stringify(['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js']),
      featured: true,
      displayOrder: 2,
    },
    {
      title: 'Jarvis AI Assistant',
      description: 'An intelligent voice-controlled AI assistant with real-time speech recognition, text-to-speech output, web search integration, and natural language processing. Features a futuristic glassmorphic UI.',
      category: 'FULLSTACK',
      techStack: JSON.stringify(['React', 'Node.js', 'OpenAI API', 'Web Speech API', 'Express']),
      featured: true,
      displayOrder: 3,
    },
    {
      title: 'Portfolio Website',
      description: 'This very portfolio — a cinematic, Apple-inspired personal website with 3D elements, GSAP scroll animations, and a full CMS admin panel. Built for performance with 95+ Lighthouse scores.',
      category: 'FRONTEND',
      techStack: JSON.stringify(['Next.js 14', 'Three.js', 'GSAP', 'Framer Motion', 'Prisma']),
      featured: false,
      displayOrder: 4,
    },
    {
      title: 'DevConnect API',
      description: 'A robust RESTful API for a developer social network. Features JWT authentication, profile management, post CRUD with likes and comments, and follow/unfollow system with real-time notifications.',
      category: 'BACKEND',
      techStack: JSON.stringify(['Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker']),
      featured: false,
      displayOrder: 5,
    },
    {
      title: 'E-Commerce Dashboard',
      description: 'Modern admin dashboard for e-commerce platforms with real-time analytics, inventory management, order tracking, and customer insights. Dark-themed UI with interactive charts and data tables.',
      category: 'FRONTEND',
      techStack: JSON.stringify(['React', 'TypeScript', 'Recharts', 'Tailwind CSS', 'Zustand']),
      featured: false,
      displayOrder: 6,
    },
  ];

  for (const project of projects) {
    await prisma.project.create({ data: project });
  }
  console.log('  ✓ Projects created');

  // ── Experience ───────────────────────────────────
  const experiences = [
    {
      company: 'Tech Startup',
      role: 'Full Stack Developer',
      startDate: new Date('2023-06-01'),
      endDate: null,
      description: 'Leading development of scalable web applications using React, Node.js, and PostgreSQL. Architect microservices, implement CI/CD pipelines, and mentor junior developers. Reduced page load times by 40% through performance optimization.',
      displayOrder: 1,
    },
    {
      company: 'Digital Agency',
      role: 'Frontend Developer',
      startDate: new Date('2022-01-01'),
      endDate: new Date('2023-05-31'),
      description: 'Built responsive, accessible web interfaces for enterprise clients using React and TypeScript. Implemented complex animations with GSAP and Framer Motion. Collaborated with design teams to deliver pixel-perfect UIs.',
      displayOrder: 2,
    },
    {
      company: 'Freelance',
      role: 'Web Developer',
      startDate: new Date('2021-03-01'),
      endDate: new Date('2021-12-31'),
      description: 'Delivered 10+ client projects ranging from landing pages to full-stack applications. Specialized in modern JavaScript frameworks, responsive design, and API integrations.',
      displayOrder: 3,
    },
  ];

  for (const exp of experiences) {
    await prisma.experience.create({ data: exp });
  }
  console.log('  ✓ Experience entries created');

  // ── Education ────────────────────────────────────
  const educations = [
    {
      degree: 'Bachelor of Technology in Computer Science',
      institution: 'GVP College of Engineering',
      year: '2024',
      grade: '8.5 CGPA',
      displayOrder: 1,
    },
    {
      degree: 'Intermediate (MPC)',
      institution: 'Sri Chaitanya Junior College',
      year: '2020',
      grade: '95%',
      displayOrder: 2,
    },
  ];

  for (const edu of educations) {
    await prisma.education.create({ data: edu });
  }
  console.log('  ✓ Education entries created');

  // ── Skills ───────────────────────────────────────
  const skills = [
    // Frontend
    { name: 'React', category: 'FRONTEND', proficiency: 95, displayOrder: 1 },
    { name: 'Next.js', category: 'FRONTEND', proficiency: 90, displayOrder: 2 },
    { name: 'TypeScript', category: 'FRONTEND', proficiency: 88, displayOrder: 3 },
    { name: 'Tailwind CSS', category: 'FRONTEND', proficiency: 92, displayOrder: 4 },
    { name: 'Framer Motion', category: 'FRONTEND', proficiency: 85, displayOrder: 5 },
    { name: 'Three.js', category: 'FRONTEND', proficiency: 70, displayOrder: 6 },
    // Backend
    { name: 'Node.js', category: 'BACKEND', proficiency: 90, displayOrder: 7 },
    { name: 'Express.js', category: 'BACKEND', proficiency: 88, displayOrder: 8 },
    { name: 'Python', category: 'BACKEND', proficiency: 75, displayOrder: 9 },
    // Database
    { name: 'PostgreSQL', category: 'DATABASE', proficiency: 85, displayOrder: 10 },
    { name: 'MongoDB', category: 'DATABASE', proficiency: 82, displayOrder: 11 },
    { name: 'Redis', category: 'DATABASE', proficiency: 70, displayOrder: 12 },
    { name: 'Prisma', category: 'DATABASE', proficiency: 88, displayOrder: 13 },
    // DevOps
    { name: 'Docker', category: 'DEVOPS', proficiency: 78, displayOrder: 14 },
    { name: 'Git', category: 'DEVOPS', proficiency: 90, displayOrder: 15 },
    { name: 'Vercel', category: 'DEVOPS', proficiency: 85, displayOrder: 16 },
    { name: 'AWS', category: 'DEVOPS', proficiency: 65, displayOrder: 17 },
    // Tools
    { name: 'VS Code', category: 'TOOLS', proficiency: 95, displayOrder: 18 },
    { name: 'Figma', category: 'TOOLS', proficiency: 72, displayOrder: 19 },
    { name: 'Postman', category: 'TOOLS', proficiency: 85, displayOrder: 20 },
  ];

  for (const skill of skills) {
    await prisma.skill.create({ data: skill });
  }
  console.log('  ✓ Skills created');

  // ── Certifications ───────────────────────────────
  const certifications = [
    {
      name: 'AWS Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: new Date('2023-08-15'),
      credentialUrl: 'https://aws.amazon.com/certification/',
      displayOrder: 1,
    },
    {
      name: 'Meta Front-End Developer',
      issuer: 'Meta (via Coursera)',
      date: new Date('2023-03-20'),
      credentialUrl: 'https://coursera.org/',
      displayOrder: 2,
    },
    {
      name: 'JavaScript Algorithms & Data Structures',
      issuer: 'freeCodeCamp',
      date: new Date('2022-11-10'),
      credentialUrl: 'https://freecodecamp.org/',
      displayOrder: 3,
    },
  ];

  for (const cert of certifications) {
    await prisma.certification.create({ data: cert });
  }
  console.log('  ✓ Certifications created');

  // ── Testimonials ─────────────────────────────────
  const testimonials = [
    {
      name: 'Alex Johnson',
      role: 'Engineering Manager',
      company: 'TechCorp',
      quote: 'Saran is one of the most talented developers I\'ve worked with. His attention to detail and ability to deliver complex features ahead of schedule is remarkable. He elevated our entire frontend architecture.',
      display: true,
      displayOrder: 1,
    },
    {
      name: 'Priya Sharma',
      role: 'Product Designer',
      company: 'DesignStudio',
      quote: 'Working with Saran was a breath of fresh air. He has an exceptional eye for translating designs into pixel-perfect, performant interfaces. His animations bring designs to life in ways I never imagined.',
      display: true,
      displayOrder: 2,
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      company: 'StartupXYZ',
      quote: 'Saran built our entire backend infrastructure from scratch. His code is clean, well-documented, and scalable. He thinks about edge cases before they become problems. A true 10x developer.',
      display: true,
      displayOrder: 3,
    },
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial });
  }
  console.log('  ✓ Testimonials created');

  // ── Site Settings ────────────────────────────────
  const existingSettings = await prisma.siteSettings.findFirst();
  if (!existingSettings) {
    await prisma.siteSettings.create({
      data: {
        siteName: 'Saran Neralla',
        siteDescription: 'Full Stack Developer — Building elegant, scalable web experiences',
        showTestimonials: true,
        showGithubStats: true,
        showSpotifyWidget: false,
        showVisitorCounter: true,
        visitorCount: 0,
      },
    });
  }
  console.log('  ✓ Site settings created');

  console.log('\n✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

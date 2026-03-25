// ───────────────────────────────────────────────────────
// Portfolio Home Page — Composes all public sections
// ───────────────────────────────────────────────────────

import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import TechStack from '@/components/sections/TechStack';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Certifications from '@/components/sections/Certifications';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import EasterEgg from '@/components/ui/EasterEgg';
import ResumeButton from '@/components/ui/ResumeButton';
import VisitorCounter from '@/components/ui/VisitorCounter';

export default function HomePage() {
  return (
    <main className="relative">
      <CustomCursor />
      <EasterEgg />
      <ResumeButton />
      <VisitorCounter />

      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}

import React, { useState } from 'react';
import Preloader from './components/visual/Preloader';
import ParticleCanvas from './components/visual/ParticleCanvas';
import CustomCursor from './components/common/CustomCursor';
import Navbar from './components/layout/Navbar';
import MobileMenu from './components/layout/MobileMenu';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ExperienceSection from './components/sections/ExperienceSection';
import CertificationsSection from './components/sections/CertificationsSection';
import ContactSection from './components/sections/ContactSection';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sectionIds = [
    'home',
    'about',
    'skills',
    'projects',
    'experience',
    'certifications',
    'contact',
  ];

  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="relative min-h-screen bg-[#050508] text-white selection:bg-cyber-blue selection:text-white">
      {/* 1. Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* 2. Custom Interactive Fluid Cursor */}
      <CustomCursor />

      {/* 3. Dynamic Ambient 2D Particle Starfield Canvas */}
      <ParticleCanvas />

      {/* 4. Glassmorphism Top Navigation */}
      <Navbar
        activeSection={activeSection}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* 5. Full Screen Responsive Mobile Menu Overlay */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeSection={activeSection}
      />

      {/* 6. Main Portfolio Content Flow */}
      <main className="relative z-10 overflow-hidden">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      {/* 7. Footer */}
      <Footer />
    </div>
  );
}

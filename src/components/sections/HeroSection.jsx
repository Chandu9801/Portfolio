import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Download, Sparkles, MapPin, Mail, ChevronDown } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import ThreeHeroVisual from '../visual/ThreeHeroVisual';

export default function HeroSection() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = portfolioData.typewriterRoles;
    const currentRole = roles[currentRoleIndex];

    let timer;
    if (!isDeleting) {
      if (typedText.length < currentRole.length) {
        timer = setTimeout(() => {
          setTypedText(currentRole.slice(0, typedText.length + 1));
        }, 80);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (typedText.length > 0) {
        timer = setTimeout(() => {
          setTypedText(currentRole.slice(0, typedText.length - 1));
        }, 45);
      } else {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentRoleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-6 sm:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        {/* Left Column: Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="lg:col-span-7 flex flex-col z-10"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md mb-6 w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="font-mono text-xs text-gray-300 font-medium">
              {portfolioData.personal.status}
            </span>
          </div>

          {/* Name Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05] mb-4">
            Chandan<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-cyan">
              Kumbhakar
            </span>
          </h1>

          {/* Typewriter Role */}
          <div className="flex items-center gap-2 font-mono text-lg sm:text-2xl text-cyber-blue mb-4 min-h-[36px]">
            <span>{typedText}</span>
            <span className="w-0.5 h-6 bg-cyber-purple animate-pulse"></span>
          </div>

          {/* Academic Subtitle */}
          <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed max-w-xl mb-8">
            <span className="text-gray-200 font-semibold">{portfolioData.personal.degree}</span> student at{' '}
            <span className="text-gray-200 font-semibold">{portfolioData.personal.institution}</span> ({portfolioData.personal.university}) · CGPA: <span className="text-cyber-blue font-bold">{portfolioData.personal.cgpa}</span>
          </p>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyber-blue to-cyber-purple hover:opacity-90 hover:-translate-y-0.5 transition-all duration-300 shadow-glow-blue interactive"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-gray-300 bg-white/[0.04] border border-white/10 hover:border-cyber-blue/40 hover:text-white hover:-translate-y-0.5 transition-all duration-300 interactive"
            >
              <Mail className="w-4 h-4 text-cyber-blue" />
              Contact Me
            </a>
          </div>

          {/* Quick Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {portfolioData.stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm hover:border-cyber-blue/30 transition-colors"
              >
                <div className="font-extrabold text-2xl sm:text-3xl text-cyber-blue font-mono">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-gray-200 mt-1">{stat.label}</div>
                <div className="text-[10px] text-gray-400 font-mono mt-0.5">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Three.js 3D Visual & Graphic Canvas */}
        <div className="lg:col-span-5 relative w-full h-[350px] sm:h-[450px] lg:h-[550px] flex items-center justify-center">
          <ThreeHeroVisual />
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-gray-400 hover:text-cyber-blue transition-colors font-mono text-[11px] uppercase tracking-widest interactive"
      >
        <span>Scroll Down</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-cyber-blue" />
      </a>
    </section>
  );
}

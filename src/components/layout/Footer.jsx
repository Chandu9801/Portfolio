import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Phone, Heart, Code2 } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#030305] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/[0.06]">
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyber-blue to-cyber-purple p-[1.5px]">
                <div className="w-full h-full bg-[#07070d] rounded-[10px] flex items-center justify-center">
                  <span className="font-mono text-xs font-bold text-cyber-blue">CK</span>
                </div>
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {portfolioData.personal.name}
              </span>
            </div>
            <p className="text-xs text-gray-400 max-w-sm">
              B.Tech CSE Student · NSHM Knowledge Campus, Durgapur (MAKAUT). Building scalable backend systems and machine learning workflows.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-gray-400 hover:text-cyber-blue hover:border-cyber-blue/30 transition-all interactive"
              title="Email Chandan"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={`tel:${portfolioData.personal.phone}`}
              className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-gray-400 hover:text-cyber-blue hover:border-cyber-blue/30 transition-all interactive"
              title="Call Chandan"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-gray-400 hover:text-cyber-blue hover:border-cyber-blue/30 transition-all interactive"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-gray-400 hover:text-cyber-blue hover:border-cyber-blue/30 transition-all interactive"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue hover:text-white transition-all interactive ml-2"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-mono text-center sm:text-left">
          <p>© {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed & Engineered with React, Vite & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

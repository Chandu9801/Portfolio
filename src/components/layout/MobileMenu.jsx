import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Send, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function MobileMenu({ isOpen, onClose, activeSection }) {
  const navItems = [
    { id: 'home', label: 'Home', num: '00' },
    { id: 'about', label: 'About', num: '01' },
    { id: 'skills', label: 'Skills', num: '02' },
    { id: 'projects', label: 'Projects', num: '03' },
    { id: 'experience', label: 'Experience', num: '04' },
    { id: 'certifications', label: 'Certifications', num: '05' },
    { id: 'contact', label: 'Contact', num: '06' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] bg-[#050508]/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 md:hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyber-blue to-cyber-purple p-[1.5px]">
                <div className="w-full h-full bg-[#07070d] rounded-[10px] flex items-center justify-center">
                  <span className="font-mono text-xs font-bold text-cyber-blue">CK</span>
                </div>
              </div>
              <span className="font-bold text-sm text-white">{portfolioData.personal.name}</span>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-gray-300 hover:text-white"
              aria-label="Close Menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-4 my-auto">
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={onClose}
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 + 0.1 }}
                  className={`flex items-baseline justify-between py-2 border-b border-white/[0.06] text-xl font-bold tracking-tight transition-colors ${
                    isActive ? 'text-cyber-blue' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-gray-500">{item.num}</span>
                </motion.a>
              );
            })}
          </div>

          {/* Footer Socials */}
          <div className="pt-6 border-t border-white/[0.08]">
            <p className="text-xs text-gray-400 mb-3 font-mono">CONNECT WITH ME</p>
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-gray-300 hover:text-white"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${portfolioData.personal.phone}`}
                className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-gray-300 hover:text-white"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.personal.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-gray-300 hover:text-white"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ index, title, highlight, subtitle, align = 'left' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      className={`mb-12 md:mb-16 ${isCenter ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}
    >
      <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyber-blue/25 bg-cyber-blue/5 text-cyber-blue font-mono text-xs tracking-widest uppercase mb-4 ${isCenter ? 'mx-auto' : ''}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse"></span>
        {index}
      </div>
      
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
        {title}{' '}
        {highlight && (
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-cyan">
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-gray-400 font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

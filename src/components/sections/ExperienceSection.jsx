import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { portfolioData } from '../../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
      <SectionHeader
        index="04 / EXPERIENCE"
        title="Professional"
        highlight="Journey"
        subtitle="Internship roles spanning backend software engineering, AI/ML development, and startup operations."
      />

      <div className="relative pl-6 sm:pl-8 border-l border-white/[0.08] space-y-12 max-w-4xl">
        {portfolioData.experience.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="relative group"
          >
            {/* Timeline Node Indicator */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#050508] border-2 border-cyber-blue flex items-center justify-center shadow-glow-blue">
              <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse"></div>
            </div>

            {/* Glass Card Container */}
            <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border border-white/[0.08]">
              {/* Badge & Period Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className={`text-[11px] font-mono px-3 py-1 rounded-full border ${exp.statusColor}`}>
                  {exp.status}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-cyber-blue" />
                  {exp.period}
                </span>
              </div>

              {/* Role & Company */}
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {exp.role}
              </h3>
              <div className="flex items-center gap-2 text-sm text-cyber-blue font-medium mt-1 mb-4">
                <Building2 className="w-4 h-4" />
                <span>{exp.company}</span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                {exp.description}
              </p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                {exp.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] border border-white/[0.08] text-gray-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

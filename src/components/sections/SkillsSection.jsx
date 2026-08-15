import React from 'react';
import { motion } from 'framer-motion';
import { Server, Code2, Cpu, Check } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { portfolioData } from '../../data/portfolioData';

const iconMap = {
  Server,
  Code2,
  Cpu
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
      <SectionHeader
        index="02 / SKILLS"
        title="Technical"
        highlight="Arsenal"
        subtitle="Categorized proficiency in backend architectures, programming languages, database systems, and AI tooling."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {portfolioData.skills.map((skillGroup, groupIdx) => {
          const Icon = iconMap[skillGroup.icon] || Code2;
          return (
            <motion.div
              key={groupIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: groupIdx * 0.15 }}
              className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-white/[0.08]"
            >
              <div>
                {/* Header with Icon */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 text-cyber-blue shadow-glow-blue">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {skillGroup.category}
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                      {skillGroup.description}
                    </p>
                  </div>
                </div>

                {/* Skill Items with Animated Progress Bars */}
                <div className="space-y-4 mt-6">
                  {skillGroup.items.map((skill, idx) => (
                    <div key={idx} className="group">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-gray-300 font-medium group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                        <span className="font-mono text-gray-500 group-hover:text-cyber-blue transition-colors">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-white/[0.05] rounded-full overflow-hidden p-0.5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: 0.2 + idx * 0.08, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-cyber-blue to-cyber-purple"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-gray-400">
                <span>{skillGroup.items.length} Tech Skills</span>
                <span className="text-cyber-blue">Production Ready</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

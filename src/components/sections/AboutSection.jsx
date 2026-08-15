import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Building2, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { portfolioData } from '../../data/portfolioData';

export default function AboutSection() {
  const { about, personal } = portfolioData;

  const infoRows = [
    { label: "Institution", value: personal.institution, icon: Building2 },
    { label: "University", value: personal.university, icon: BookOpen },
    { label: "Degree & Year", value: `${personal.degree} (${personal.duration})`, icon: GraduationCap },
    { label: "Current CGPA", value: `${personal.cgpa} / 10.0`, icon: Award },
    { label: "Location", value: personal.location, icon: MapPin },
  ];

  return (
    <section id="about" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
      <SectionHeader
        index="01 / ABOUT"
        title="Engineering Resilient"
        highlight="Backend Systems"
        subtitle="Bridging theoretical computer science with scalable production-grade server architectures and machine learning."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Narrative Story & Tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 space-y-5"
        >
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed font-normal">
            {about.paragraph1}
          </p>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            {about.paragraph2}
          </p>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            {about.paragraph3}
          </p>

          {/* Skill Tag Pills */}
          <div className="pt-4">
            <h4 className="font-mono text-xs text-cyber-blue uppercase tracking-wider mb-3">
              Core Competencies
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {about.highlights.map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.03] border border-cyber-blue/20 text-gray-300 hover:border-cyber-blue hover:text-white transition-all duration-300 cursor-default"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyber-blue" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Academic Identity Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <div className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl border border-white/10">
            {/* Ambient inner glow */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-cyber-purple/15 rounded-full blur-2xl pointer-events-none"></div>

            {/* Profile Monogram Header */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/[0.08]">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyber-blue via-cyber-purple to-cyber-cyan p-[2px]">
                <div className="w-full h-full bg-[#0c0c14] rounded-[14px] flex items-center justify-center">
                  <span className="font-mono text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    CK
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {personal.name}
                </h3>
                <p className="text-xs text-cyber-blue font-mono">
                  B.Tech CSE Undergraduate
                </p>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  Dhanbad · Durgapur
                </p>
              </div>
            </div>

            {/* Specs List */}
            <div className="space-y-4">
              {infoRows.map((row, idx) => {
                const Icon = row.icon;
                return (
                  <div key={idx} className="flex items-start justify-between gap-3 text-xs sm:text-sm">
                    <span className="text-gray-400 flex items-center gap-2 shrink-0">
                      <Icon className="w-4 h-4 text-cyber-blue/80" />
                      {row.label}
                    </span>
                    <span className="text-gray-200 font-medium text-right">
                      {row.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

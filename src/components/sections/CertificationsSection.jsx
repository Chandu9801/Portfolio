import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, BarChart3, Brain, Database, Award, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { portfolioData } from '../../data/portfolioData';

const iconMap = {
  Cloud,
  BarChart3,
  Brain,
  Database
};

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
      <SectionHeader
        index="05 / CERTIFICATIONS"
        title="Verified"
        highlight="Credentials"
        subtitle="Industry credentials from Google Cloud, TATA, and AICTE in Generative AI, Data Visualization, and Backend Development."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {portfolioData.certifications.map((cert, idx) => {
          const Icon = iconMap[cert.icon] || Award;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-white/[0.08] group relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${cert.gradient} rounded-full blur-2xl pointer-events-none`}></div>

              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 text-cyber-blue shadow-glow-blue">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`text-[11px] font-mono px-3 py-1 rounded-full border ${cert.badgeColor}`}>
                    {cert.issuer} · {cert.year}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-2 group-hover:text-cyber-blue transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4">
                  {cert.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-cyber-blue font-mono">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Credential
                </span>
                <span className="text-gray-500">{cert.year}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

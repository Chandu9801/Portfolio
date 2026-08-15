import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, CheckCircle2, ArrowUpRight, FolderGit2 } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { portfolioData } from '../../data/portfolioData';

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
      <SectionHeader
        index="03 / PROJECTS"
        title="Featured"
        highlight="Creations"
        subtitle="A curated selection of backend applications, RESTful services, and machine learning pipelines."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {portfolioData.projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="glass-card glass-card-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative group border border-white/[0.08] overflow-hidden"
          >
            {/* Top decorative gradient line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-blue/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div>
              {/* Card Meta Header */}
              <div className="flex items-center justify-between mb-5">
                <span className={`text-xs font-mono px-3 py-1 rounded-full border ${project.badgeColor}`}>
                  {project.badge}
                </span>
                <span className="font-mono text-xs text-gray-500 font-bold">
                  {project.num}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3 group-hover:text-cyber-blue transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Key Bullet Highlights */}
              <div className="space-y-2 mb-6">
                {project.highlights.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2 text-xs text-gray-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyber-blue shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/[0.03] border border-white/[0.08] text-gray-400 group-hover:border-cyber-blue/25 group-hover:text-gray-300 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Links / Action Footer */}
            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyber-blue hover:text-white transition-colors interactive"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-white transition-colors interactive"
              >
                <span>View Details</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

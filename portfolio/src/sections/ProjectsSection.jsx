import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code2, CheckCircle2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

const categories = ['All', 'Full Stack', 'Backend'];

const ProjectCard = ({ project, index }) => (
  <motion.div
    className="project-card group relative flex flex-col"
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20, scale: 0.95 }}
    transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    layout
  >
    {/* Card image / visual header */}
    <div className="relative h-48 overflow-hidden">
      {/* Gradient placeholder */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
        style={{ backdropFilter: 'blur(0px)' }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '25px 25px',
        }}
      />

      {/* Project title overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{
            background: `${project.accentColor}20`,
            border: `1.5px solid ${project.accentColor}40`,
          }}
        >
          <Code2 size={24} style={{ color: project.accentColor }} />
        </div>
        <div
          className="px-3 py-1 rounded-full text-xs font-semibold"
          style={{
            background: `${project.accentColor}18`,
            border: `1px solid ${project.accentColor}30`,
            color: project.accentColor,
          }}
        >
          {project.category}
        </div>
      </div>

      {/* Hover overlay with links */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center gap-3"
        style={{ background: 'rgba(2,6,23,0.7)', backdropFilter: 'blur(4px)' }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        <motion.a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} GitHub`}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium"
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#F8FAFC',
          }}
          whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.15)' }}
          whileTap={{ scale: 0.97 }}
        >
          <FaGithub size={15} />
          Code
        </motion.a>
        {project.live ? (
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} Live Demo`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium"
            style={{
              background: `${project.accentColor}20`,
              border: `1px solid ${project.accentColor}40`,
              color: project.accentColor,
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <ExternalLink size={15} />
            Live Demo
          </motion.a>
        ) : null}
      </motion.div>
    </div>

    {/* Card body */}
    <div className="flex flex-col flex-1 p-5 gap-4">
      <div>
        <h3
          className="font-bold text-[#F8FAFC] text-base mb-2 group-hover:text-white transition-colors"
          style={{ fontFamily: '"Sora", sans-serif' }}
        >
          {project.title}
        </h3>
        <p className="text-[#94A3B8] text-sm leading-relaxed line-clamp-2">
          {project.description}
        </p>
      </div>

      {/* Features */}
      <div className="space-y-1.5">
        {project.features.slice(0, 3).map((feature) => (
          <div key={feature} className="flex items-start gap-2">
            <CheckCircle2 size={13} className="shrink-0 mt-0.5" style={{ color: project.accentColor }} />
            <span className="text-xs text-[#64748B]">{feature}</span>
          </div>
        ))}
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        {project.tech.map((t) => (
          <span
            key={t}
            className="tech-badge"
            style={{
              background: `${project.accentColor}10`,
              borderColor: `${project.accentColor}25`,
              color: `${project.accentColor}CC`,
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* CTA row */}
      <div className="flex items-center gap-2 pt-1">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} on GitHub`}
          className="flex items-center gap-2 text-xs text-[#64748B] hover:text-[#93C5FD] transition-colors font-medium"
        >
          <FaGithub size={14} />
          View Source
        </a>
        {project.live && (
          <>
            <span className="text-[#334155] text-xs">•</span>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title}`}
              className="flex items-center gap-2 text-xs text-[#64748B] hover:text-[#93C5FD] transition-colors font-medium"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          </>
        )}
      </div>
    </div>
  </motion.div>
);

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="py-24 lg:py-32 relative"
      style={{ fontFamily: '"Inter", sans-serif' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(59,130,246,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="section-container relative">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            What I've built
          </motion.p>
          <motion.h2
            style={{
              fontFamily: '"Sora", sans-serif',
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              fontWeight: 700,
              lineHeight: 1.2,
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Featured{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #10B981, #14B8A6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Projects
            </span>
          </motion.h2>
          <motion.p
            className="mt-3 text-[#64748B] text-sm max-w-lg mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            Full-stack applications built with modern architectures and engineering best practices.
          </motion.p>
        </div>

        {/* Filter tabs */}
        <motion.div
          className="flex items-center justify-center gap-2 mb-10 flex-wrap"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={
                activeFilter === cat
                  ? {
                      background: 'linear-gradient(135deg, rgba(59,130,246,0.25), rgba(139,92,246,0.25))',
                      border: '1px solid rgba(59,130,246,0.4)',
                      color: '#93C5FD',
                    }
                  : {
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: '#64748B',
                    }
              }
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Project grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-[#64748B] text-sm mb-4">Want to see more of my work?</p>
          <motion.a
            href="https://github.com/sarvesht"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <FaGithub size={16} />
            View All on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;

import { motion } from 'framer-motion';
import { Code2, Layers, Award, Cpu, Globe, BookOpen, Zap } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const iconMap = { Code2, Layers, Github: FaGithub, Award };

const StatCard = ({ stat, index }) => {
  const Icon = iconMap[stat.icon] || Code2;
  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 + 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03 }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 mx-auto"
        style={{
          background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))',
          border: '1px solid rgba(59,130,246,0.2)',
        }}
      >
        <Icon size={18} className="text-blue-400" />
      </div>
      <div
        className="text-2xl font-bold mb-1"
        style={{
          fontFamily: '"Sora", sans-serif',
          background: 'linear-gradient(135deg, #F8FAFC, #CBD5E1)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {stat.value}
      </div>
      <div className="text-xs text-[#64748B] font-medium uppercase tracking-wider">{stat.label}</div>
    </motion.div>
  );
};

const AboutSection = () => (
  <section
    id="about"
    className="py-24 lg:py-32 relative"
    style={{ fontFamily: '"Inter", sans-serif' }}
  >
    {/* Subtle bg glow */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(59,130,246,0.04) 0%, transparent 70%)',
      }}
    />

    <div className="section-container relative">
      {/* Section header */}
      <div className="text-center mb-16">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Get to know me
        </motion.p>
        <motion.h2
          className="text-3xl md:text-5xl font-semibold mb-4"
          style={{
            fontFamily: '"Sora", sans-serif',
            lineHeight: 1.2,
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          About{' '}
          <span
            style={{
              background: 'linear-gradient(to right, #10B981, #14B8A6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Me
          </span>
        </motion.h2>
      </div>

      {/* Content grid */}
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left — Visual */}
        <motion.div
          className="relative flex justify-center"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative max-w-[360px] w-full">
            {/* Main visual container */}
            <div
              className="relative rounded-3xl overflow-hidden aspect-square flex items-center justify-center"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {/* Abstract developer illustration */}
              <div className="w-full h-full p-8 flex flex-col items-center justify-center gap-6">
                {/* Profile initial avatar */}
                <div className="relative">
                  <div
                    className="w-28 h-28 rounded-3xl flex items-center justify-center text-5xl font-bold"
                    style={{
                      fontFamily: '"Sora", sans-serif',
                      background: 'linear-gradient(135deg, rgba(59,130,246,0.3), rgba(139,92,246,0.3))',
                      border: '2px solid rgba(59,130,246,0.3)',
                      color: '#93C5FD',
                      boxShadow: '0 0 40px rgba(59,130,246,0.2)',
                    }}
                  >
                    ST
                  </div>
                  <div
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, #10B981, #059669)',
                      border: '2px solid #020617',
                    }}
                  >
                    <Zap size={14} className="text-white" />
                  </div>
                </div>

                {/* Info chips */}
                <div className="flex flex-col items-center gap-3 w-full">
                  {[
                    { icon: Code2, text: 'Full Stack Developer', color: '#10B981' },
                    { icon: Globe, text: 'Java & Spring Boot', color: '#14B8A6' },
                    { icon: BookOpen, text: 'CSE Student', color: '#10B981' },
                  ].map(({ icon: Icon, text, color }) => (
                    <div
                      key={text}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-xl w-full"
                      style={{
                        background: `rgba(${color === '#10B981' ? '59,130,246' : color === '#14B8A6' ? '139,92,246' : '16,185,129'},0.08)`,
                        border: `1px solid rgba(${color === '#10B981' ? '59,130,246' : color === '#14B8A6' ? '139,92,246' : '16,185,129'},0.2)`,
                      }}
                    >
                      <Icon size={15} style={{ color }} />
                      <span className="text-sm text-[#CBD5E1] font-medium">{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Corner glow */}
              <div
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)',
                }}
              />
            </div>

            {/* Decorative elements */}
            <div
              className="absolute -bottom-4 -left-4 w-20 h-20 rounded-2xl"
              style={{
                background: 'rgba(139,92,246,0.08)',
                border: '1px solid rgba(139,92,246,0.15)',
              }}
            />
            <div
              className="absolute -top-4 -right-4 w-14 h-14 rounded-2xl"
              style={{
                background: 'rgba(59,130,246,0.08)',
                border: '1px solid rgba(59,130,246,0.15)',
              }}
            />
          </div>
        </motion.div>

        {/* Right — Content */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <p className="text-[#CBD5E1] text-base leading-relaxed">
              {personalInfo.about.intro}
            </p>
            <p className="text-[#94A3B8] text-sm leading-relaxed">
              {personalInfo.about.passion}
            </p>
            <p className="text-[#94A3B8] text-sm leading-relaxed">
              {personalInfo.about.mindset}
            </p>

            {/* Current focus badge */}
            <div
              className="flex items-start gap-3 p-4 rounded-xl mt-2"
              style={{
                background: 'rgba(16,185,129,0.06)',
                border: '1px solid rgba(16,185,129,0.15)',
              }}
            >
              <Cpu size={16} className="text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-1">Currently Focusing On</p>
                <p className="text-sm text-[#94A3B8]">{personalInfo.about.currentFocus}</p>
              </div>
            </div>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {personalInfo.stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;

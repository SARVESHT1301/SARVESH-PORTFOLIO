import { motion } from 'framer-motion';
import { Cloud, GraduationCap, Trophy, Zap, BadgeCheck } from 'lucide-react';
import { certifications } from '../data/portfolioData';

const iconMap = { Cloud, GraduationCap, Trophy, Zap, BadgeCheck };

const CertCard = ({ cert, index }) => {
  const Icon = iconMap[cert.icon] || BadgeCheck;

  return (
    <motion.div
      className="cert-card group relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5%' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* BG gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${cert.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />

      {/* Corner glow */}
      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle, ${cert.color}60, transparent)` }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
            style={{
              background: `${cert.color}18`,
              border: `1.5px solid ${cert.color}35`,
            }}
          >
            <Icon size={22} style={{ color: cert.color }} />
          </div>

          {/* Verified badge */}
          <div className="flex items-center gap-1.5">
            <BadgeCheck size={14} className="text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">Verified</span>
          </div>
        </div>

        {/* Content */}
        <h3
          className="font-semibold text-[#F8FAFC] mb-1 text-sm leading-snug"
          style={{ fontFamily: '"Sora", sans-serif' }}
        >
          {cert.title}
        </h3>
        <p className="text-xs text-[#64748B] mb-3 font-medium">{cert.issuer}</p>
        <p className="text-xs text-[#94A3B8] leading-relaxed">{cert.description}</p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <span
            className="text-xs px-2.5 py-1 rounded-full font-medium"
            style={{
              background: `${cert.color}12`,
              color: cert.color,
              border: `1px solid ${cert.color}25`,
            }}
          >
            {cert.platform}
          </span>
          <span className="text-xs text-[#475569]">{cert.year}</span>
        </div>
      </div>
    </motion.div>
  );
};

const CertificationsSection = () => (
  <section
    id="certifications"
    className="py-24 lg:py-32 relative"
    style={{ fontFamily: '"Inter", sans-serif' }}
  >
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse 70% 50% at 80% 30%, rgba(139,92,246,0.05) 0%, transparent 70%)',
      }}
    />

    <div className="section-container relative">
      {/* Header */}
      <div className="text-center mb-14">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Credentials
        </motion.p>
        <motion.h2
          className="text-3xl md:text-5xl font-semibold mb-4"
          style={{
            fontFamily: '"Sora", sans-serif',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Certifications &{' '}
          <span
            style={{
              background: 'linear-gradient(to right, #10B981, #14B8A6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Achievements
          </span>
        </motion.h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert, i) => (
          <CertCard key={cert.id} cert={cert} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;

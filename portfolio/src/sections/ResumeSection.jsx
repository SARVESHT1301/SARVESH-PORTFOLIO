import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle2, Eye } from 'lucide-react';

const highlights = [
  'ATS-friendly format',
  'Clean structured layout',
  'Quantified achievements',
  'Full-stack skill coverage',
];

const ResumeSection = () => (
  <section
    id="resume"
    className="py-24 lg:py-32 relative"
    style={{ fontFamily: '"Inter", sans-serif' }}
  >
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59,130,246,0.04) 0%, transparent 70%)',
      }}
    />

    <div className="section-container relative">
      <div className="max-w-2xl mx-auto text-center">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My credentials
        </motion.p>
        <motion.h2
          style={{
            fontFamily: '"Sora", sans-serif',
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 700,
            marginBottom: '0.75rem',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          My{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #10B981, #14B8A6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Resume
          </span>
        </motion.h2>
        <motion.p
          className="text-[#64748B] text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          A concise, professionally formatted resume highlighting my skills, projects, and technical expertise.
        </motion.p>
      </div>

      {/* Resume card */}
      <motion.div
        className="max-w-lg mx-auto mt-12 rounded-3xl p-8 flex flex-col items-center gap-6"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(20px)',
        }}
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ borderColor: 'rgba(59,130,246,0.25)', boxShadow: '0 0 40px rgba(59,130,246,0.08)' }}
      >
        {/* File icon */}
        <div className="relative">
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))',
              border: '1.5px solid rgba(59,130,246,0.3)',
            }}
          >
            <FileText size={36} className="text-blue-400" />
          </div>
          <div
            className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #10B981, #059669)',
              border: '2px solid #020617',
            }}
          >
            <CheckCircle2 size={14} className="text-white" />
          </div>
        </div>

        <div className="text-center">
          <h3
            className="font-bold text-[#F8FAFC] mb-1"
            style={{ fontFamily: '"Sora", sans-serif' }}
          >
            Sarvesh T — Resume
          </h3>
          <p className="text-xs text-[#64748B]">Software Engineer · Full Stack Developer</p>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-2 gap-2 w-full">
          {highlights.map((hl) => (
            <div
              key={hl}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl"
              style={{
                background: 'rgba(16,185,129,0.06)',
                border: '1px solid rgba(16,185,129,0.12)',
              }}
            >
              <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
              <span className="text-xs text-[#94A3B8]">{hl}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 w-full">
          <motion.a
            href="/Sarvesh_T_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center justify-center gap-2 text-sm flex-1"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Preview resume"
          >
            <Eye size={15} />
            Preview
          </motion.a>
          <motion.a
            href="/Sarvesh_T_Resume.pdf"
            download="Sarvesh_T_Resume.pdf"
            className="btn-primary flex items-center justify-center gap-2 text-sm flex-1"
            style={{ position: 'relative', zIndex: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Download resume"
          >
            <Download size={15} />
            Download PDF
          </motion.a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ResumeSection;

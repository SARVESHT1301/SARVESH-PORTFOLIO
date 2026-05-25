import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowDown, Download, Eye, Code2, Server, Layers, Cpu } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const roles = personalInfo.roles;

const TypingAnimation = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(80);

  useEffect(() => {
    const timer = setTimeout(() => {
      const fullText = roles[currentRole];

      if (!isDeleting) {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        if (displayText.length === fullText.length) {
          setSpeed(2000);
          setIsDeleting(true);
        } else {
          setSpeed(80);
        }
      } else {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setCurrentRole((prev) => (prev + 1) % roles.length);
          setSpeed(200);
        } else {
          setSpeed(40);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRole, speed]);

  return (
    <span className="text-blue-400 font-semibold">
      {displayText}
      <span className="typing-cursor" />
    </span>
  );
};

const FloatingTechIcon = ({ icon: Icon, label, style, delay }) => (
  <motion.div
    className="absolute hidden lg:flex flex-col items-center gap-1.5"
    style={style}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
  >
    <motion.div
      className="w-12 h-12 rounded-2xl flex items-center justify-center"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
      }}
      animate={{
        y: [0, -8, 0],
        rotate: [0, 3, -3, 0],
      }}
      transition={{
        duration: 4 + Math.random() * 2,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: Math.random() * 2,
      }}
    >
      <Icon size={22} className="text-blue-400" />
    </motion.div>
    <span className="text-[10px] text-[#94A3B8] font-medium">{label}</span>
  </motion.div>
);

const HeroSection = () => {
  const handleViewProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };


  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '80px' }}
    >
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
            top: '-10%',
            left: '-10%',
          }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
            bottom: '5%',
            right: '-5%',
          }}
          animate={{ x: [0, -25, 0], y: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="section-container w-full py-16 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="flex flex-col gap-7 relative z-10">
            {/* Greeting badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <div
                className="flex items-center gap-2.5 px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  background: 'rgba(16,185,129,0.08)',
border: '1px solid rgba(16,185,129,0.2)',
color: '#6EE7B7',
                }}
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Open to Software Engineering Roles
              </div>
            </motion.div>

            {/* Main heading */}
            <div>
              <motion.p
                className="text-[#94A3B8] text-lg sm:text-xl mb-3 font-medium tracking-wide"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Full Stack Developer
              </motion.p>
              <motion.h1
                className="text-5xl md:text-7xl font-bold tracking-tight leading-tight"
                style={{
                  fontFamily: '"Sora", sans-serif',
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  style={{
                    background: 'linear-gradient(to right, #F8FAFC 0%, #CBD5E1 50%, #10B981 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    display: 'block',
                    paddingBottom: '0.1em',
                  }}
                >
                  Sarvesh T
                </span>
              </motion.h1>

              {/* Dynamic role */}
              <motion.div
                className="mt-3 text-lg sm:text-xl flex items-center gap-2"
                style={{ fontFamily: '"Sora", sans-serif' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
              >
                <span className="text-[#64748B]">I'm a&nbsp;</span>
                <TypingAnimation />
              </motion.div>
            </div>

            {/* Tagline */}
            <motion.p
              className="text-[#94A3B8] text-base sm:text-lg leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              className="flex flex-wrap gap-4 mt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              <button
                className="btn-primary flex items-center gap-2.5 text-sm"
                onClick={handleViewProjects}
                style={{ position: 'relative', zIndex: 1 }}
                id="hero-view-projects"
              >
                <Eye size={16} />
                View Projects
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              className="flex items-center gap-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
            >
              <span className="text-[#475569] text-xs font-medium uppercase tracking-widest">Connect</span>
              <div
                className="h-px flex-1 max-w-[40px]"
                style={{ background: 'rgba(255,255,255,0.1)' }}
              />
              {[
                { icon: FaGithub, href: personalInfo.github, label: 'GitHub' },
                { icon: FaLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
                { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    color: '#94A3B8',
                  }}
                  whileHover={{
                    scale: 1.05,
                    y: -2,
                    color: '#F8FAFC',
                    borderColor: 'rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.05)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right — Visual */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative w-full max-w-[480px] aspect-square">
              {/* Outer glow ring */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
                }}
              />

              {/* Main card */}
              <div
                className="absolute inset-[10%] rounded-3xl flex items-center justify-center"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Code block visual */}
                <div className="w-full max-w-[300px] p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-3 h-3 rounded-full bg-red-400/70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                    <div className="w-3 h-3 rounded-full bg-green-400/70" />
                    <span className="ml-2 text-xs text-[#475569] font-mono">sarvesh.java</span>
                  </div>

                  <div className="space-y-2 font-mono text-xs sm:text-sm">
                    <div className="text-blue-400">
                      <span className="text-purple-400">class </span>
                      <span className="text-yellow-300">Developer</span>
                      <span className="text-[#CBD5E1]"> {'{'}</span>
                    </div>
                    <div className="pl-4 text-[#94A3B8]">
                      <span className="text-blue-300">String </span>
                      <span className="text-[#F8FAFC]">name </span>
                      <span className="text-[#CBD5E1]">= </span>
                      <span className="text-green-300">"Sarvesh T"</span><span className="text-[#CBD5E1]">;</span>
                    </div>
                    <div className="pl-4 text-[#94A3B8]">
                      <span className="text-blue-300">String[] </span>
                      <span className="text-[#F8FAFC]">stack </span>
                      <span className="text-[#CBD5E1]">= {'{'}</span>
                    </div>
                    <div className="pl-8 text-green-300 text-xs">
                      "Java", "Spring",<br />
                      "React", "MySQL"
                    </div>
                    <div className="pl-4 text-[#CBD5E1]">{'}'};</div>
                    <div className="pl-4 mt-2">
                      <span className="text-purple-400">boolean </span>
                      <span className="text-[#F8FAFC]">available </span>
                      <span className="text-[#CBD5E1]">=</span>
                      <br />
                      <span className="pl-4 text-green-300">true</span><span className="text-[#CBD5E1]">;</span>
                    </div>
                    <div className="text-[#CBD5E1]">{'}'}</div>
                  </div>
                </div>

                {/* Gradient overlay at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1/3 rounded-b-3xl"
                  style={{
                    background: 'linear-gradient(to top, rgba(2,6,23,0.8), transparent)',
                  }}
                />
              </div>

              {/* Floating tech icons */}
              <FloatingTechIcon
                icon={Code2}
                label="React"
                style={{ top: '5%', right: '0%' }}
                delay={0.8}
              />
              <FloatingTechIcon
                icon={Server}
                label="Spring"
                style={{ bottom: '10%', right: '-5%' }}
                delay={1.0}
              />
              <FloatingTechIcon
                icon={Layers}
                label="Full Stack"
                style={{ top: '10%', left: '-5%' }}
                delay={1.2}
              />
              <FloatingTechIcon
                icon={Cpu}
                label="Java"
                style={{ bottom: '5%', left: '0%' }}
                delay={1.4}
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          whileHover={{ scale: 1.1 }}
        >
          <span className="text-[10px] text-[#475569] uppercase tracking-widest font-medium">Scroll</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={16} className="text-[#475569]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

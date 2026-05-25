import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Terminal } from 'lucide-react';
import { navLinks } from '../../data/portfolioData';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollProgress } from '../../hooks/useScrollProgress';

const sectionIds = ['home', 'about', 'skills', 'journey', 'projects', 'certifications', 'contact'];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(sectionIds);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleNavClick = (href) => {
    setIsOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navbar */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{ fontFamily: '"Inter", sans-serif' }}
      >
        <div
          className={`transition-all duration-500 ${scrolled
              ? 'bg-[rgba(2,6,23,0.85)] backdrop-blur-[30px] border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
              : 'bg-transparent'
            }`}
        >
          <div className="section-container">
            <div className="flex items-center justify-between h-[70px]">
              {/* Logo */}
              <motion.a
                href="#home"
                onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
                className="flex items-center gap-2.5 group no-underline"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.35)]">
                  <Terminal size={17} className="text-white" strokeWidth={2.5} />
                  <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 opacity-0 group-hover:opacity-50 blur-sm transition-opacity duration-300" />
                </div>
                <div>
                  <span
                    className="font-bold text-base tracking-tight"
                    style={{
                      fontFamily: '"Sora", sans-serif',
                      background: 'linear-gradient(135deg, #F8FAFC, #CBD5E1)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Sarvesh
                  </span>
                  <span
                    className="font-bold text-base tracking-tight"
                    style={{
                      fontFamily: '"Sora", sans-serif',
                      background: 'linear-gradient(135deg, #10B981, #14B8A6)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    .dev
                  </span>
                </div>
              </motion.a>

              {/* Desktop Nav Links */}
              <nav className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => {
                  const sectionId = link.href.replace('#', '');
                  const isActive = activeSection === sectionId;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                      className={`nav-link px-3 py-1.5 rounded-lg transition-colors duration-200 ${isActive ? 'active text-white' : 'text-[#94A3B8] hover:text-white'
                        }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>

              {/* Desktop CTA */}
              <div className="hidden md:flex items-center gap-3">
                <motion.a
                  href="/Sarvesh_T_Resume.pdf"
                  download="Sarvesh_T_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center gap-2 text-sm"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  style={{ position: 'relative', zIndex: 1 }}
                >
                  <Download size={14} />
                  Resume
                </motion.a>
              </div>

              {/* Mobile hamburger */}
              <motion.button
                className="md:hidden relative z-50 w-10 h-10 flex items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04]"
                onClick={() => setIsOpen(!isOpen)}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={18} className="text-white" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={18} className="text-[#CBD5E1]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="mobile-menu-overlay md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-[280px] z-[999] md:hidden"
              style={{
                background: 'rgba(15, 23, 42, 0.98)',
                backdropFilter: 'blur(30px)',
                borderLeft: '1px solid rgba(255,255,255,0.08)',
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-col h-full pt-20 pb-8 px-6">
                <nav className="flex flex-col gap-1 flex-1">
                  {navLinks.map((link, i) => {
                    const sectionId = link.href.replace('#', '');
                    const isActive = activeSection === sectionId;
                    return (
                      <motion.a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 no-underline ${isActive
                            ? 'bg-blue-500/10 text-white border border-blue-500/20'
                            : 'text-[#94A3B8] hover:text-white hover:bg-white/[0.05]'
                          }`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 + 0.1 }}
                      >
                        {link.label}
                      </motion.a>
                    );
                  })}
                </nav>

                <motion.a
                  href="/Sarvesh_T_Resume.pdf"
                  download
                  className="btn-primary flex items-center justify-center gap-2 text-sm mt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  style={{ position: 'relative', zIndex: 1 }}
                >
                  <Download size={14} />
                  Download Resume
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

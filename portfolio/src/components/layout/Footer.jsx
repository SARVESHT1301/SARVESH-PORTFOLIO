import { motion } from 'framer-motion';
import { Mail, ArrowUp, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative border-t"
      style={{
        borderColor: 'rgba(255,255,255,0.06)',
        background: 'rgba(15, 23, 42, 0.5)',
        fontFamily: '"Inter", sans-serif',
      }}
    >
      <div className="section-container py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
              <Terminal size={14} className="text-white" />
            </div>
            <span
              className="font-semibold text-sm"
              style={{ fontFamily: '"Sora", sans-serif', color: '#F8FAFC' }}
            >
              Sarvesh T
            </span>
          </div>

          {/* Copyright */}
          <p className="text-[#64748B] text-sm text-center">
            Designed & Developed by{' '}
            <span className="gradient-text font-semibold">Sarvesh T</span>
            {' '}© {new Date().getFullYear()}
          </p>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {[
              { icon: FaGithub, href: 'https://github.com/SARVESHT1301', label: 'GitHub' },
              { icon: FaLinkedin, href: 'https://www.linkedin.com/in/sarvesh-t-714111341/', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:sarvesht1301@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#64748B',
                }}
                whileHover={{
                  scale: 1.1,
                  borderColor: 'rgba(59,130,246,0.4)',
                  color: '#10B981',
                  background: 'rgba(59,130,246,0.08)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={15} />
              </motion.a>
            ))}

            {/* Scroll to top */}
            <motion.button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 ml-1"
              style={{
                background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))',
                border: '1px solid rgba(59,130,246,0.2)',
                color: '#93C5FD',
              }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowUp size={15} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

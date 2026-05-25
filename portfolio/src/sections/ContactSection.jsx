import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail, MapPin, Send, CheckCircle2, AlertCircle, Loader2,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo, codingProfiles } from '../data/portfolioData';

const ContactSection = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState('idle'); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.message.trim()) errs.message = 'Message is required';
    else if (form.message.trim().length < 10) errs.message = 'Message too short';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setState('sending');
    // Simulate sending for demo purposes
    await new Promise((r) => setTimeout(r, 1800));
    setState('success');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setState('idle'), 5000);
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 relative"
      style={{ fontFamily: '"Inter", sans-serif' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 80%, rgba(59,130,246,0.06) 0%, transparent 70%)',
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
            Get in touch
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
            Let's{' '}
            <span
              style={{
                background: 'linear-gradient(to right, #10B981, #14B8A6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Connect
            </span>
          </motion.h2>
          <motion.p
            className="mt-3 text-[#64748B] text-sm max-w-md mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {personalInfo.availableFor}. Whether it's a project, opportunity, or just a conversation — reach out.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Left — Info */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h3
                className="font-bold text-xl text-[#F8FAFC] mb-3"
                style={{ fontFamily: '"Sora", sans-serif' }}
              >
                Open to Opportunities
              </h3>
              <p className="text-[#94A3B8] text-sm leading-relaxed">
                I'm actively looking for internship roles and collaboration opportunities in full-stack development, backend engineering, and cloud technologies.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-3">
              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: personalInfo.email,
                  href: `mailto:${personalInfo.email}`,
                  color: '#10B981',
                },
                {
                  icon: FaGithub,
                  label: 'GitHub',
                  value: `github.com/${codingProfiles?.github?.username || 'sarvesht'}`,
                  href: personalInfo.github,
                  color: '#F8FAFC',
                },
                {
                  icon: FaLinkedin,
                  label: 'LinkedIn',
                  value: `linkedin.com/in/sarvesht`,
                  href: personalInfo.linkedin,
                  color: '#0EA5E9',
                },
                {
                  icon: MapPin,
                  label: 'Location',
                  value: personalInfo.location,
                  href: null,
                  color: '#10B981',
                },
              ].map(({ icon: Icon, label, value, href, color }) => (
                <div key={label} className="flex items-center gap-3 group">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: `${color}12`,
                      border: `1px solid ${color}25`,
                    }}
                  >
                    <Icon size={16} style={{ color }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#475569] mb-0.5 uppercase tracking-wider font-medium">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('mailto') ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        className="text-sm text-[#CBD5E1] hover:text-blue-400 transition-colors truncate block"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-[#CBD5E1] truncate">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div
              className="p-5 rounded-2xl"
              style={{ background: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.12)' }}
            >
              <p className="text-xs text-[#64748B] mb-3 font-medium uppercase tracking-wider">Find me on</p>
              <div className="flex gap-3">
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
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: '#64748B',
                    }}
                    whileHover={{
                      scale: 1.12,
                      color: '#10B981',
                      borderColor: 'rgba(59,130,246,0.4)',
                      background: 'rgba(59,130,246,0.08)',
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl p-6 sm:p-8 flex flex-col gap-5"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              noValidate
            >
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-xs text-[#94A3B8] font-medium uppercase tracking-wider">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="form-input"
                  disabled={state === 'sending' || state === 'success'}
                  style={errors.name ? { borderColor: 'rgba(239,68,68,0.5)' } : {}}
                />
                {errors.name && (
                  <p className="text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle size={11} />{errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-xs text-[#94A3B8] font-medium uppercase tracking-wider">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="form-input"
                  disabled={state === 'sending' || state === 'success'}
                  style={errors.email ? { borderColor: 'rgba(239,68,68,0.5)' } : {}}
                />
                {errors.email && (
                  <p className="text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle size={11} />{errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="text-xs text-[#94A3B8] font-medium uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  rows={5}
                  className="form-input resize-none"
                  disabled={state === 'sending' || state === 'success'}
                  style={errors.message ? { borderColor: 'rgba(239,68,68,0.5)' } : {}}
                />
                {errors.message && (
                  <p className="text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle size={11} />{errors.message}
                  </p>
                )}
              </div>

              {/* Success state */}
              {state === 'success' && (
                <motion.div
                  className="flex items-center gap-3 p-4 rounded-xl"
                  style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-emerald-400">Message sent!</p>
                    <p className="text-xs text-[#94A3B8]">I'll get back to you soon.</p>
                  </div>
                </motion.div>
              )}

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={state === 'sending' || state === 'success'}
                className="btn-primary flex items-center justify-center gap-2.5 text-sm w-full mt-1"
                style={{ position: 'relative', zIndex: 1, opacity: state === 'success' ? 0.6 : 1 }}
                whileHover={state === 'idle' ? { scale: 1.02 } : {}}
                whileTap={state === 'idle' ? { scale: 0.98 } : {}}
                id="contact-submit-btn"
              >
                {state === 'sending' ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Sending...
                  </>
                ) : state === 'success' ? (
                  <>
                    <CheckCircle2 size={15} />
                    Message Sent
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

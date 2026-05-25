import { motion } from 'framer-motion';
import { Code2, Globe, Atom, Server, Cloud, Layers } from 'lucide-react';
import { journey } from '../data/portfolioData';

const iconMap = { Code2, Globe, Atom, Server, Cloud, Layers };

const JourneySection = () => (
  <section
    id="journey"
    className="py-24 lg:py-32 relative"
    style={{ fontFamily: '"Inter", sans-serif' }}
  >
    {/* BG glow */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse 60% 60% at 20% 50%, rgba(59,130,246,0.05) 0%, transparent 70%)',
      }}
    />

    <div className="section-container relative">
      {/* Header */}
      <div className="text-center mb-16">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My path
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
          transition={{ delay: 0.1 }}
        >
          Engineering{' '}
          <span
            style={{
              background: 'linear-gradient(to right, #10B981, #14B8A6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Journey
          </span>
        </motion.h2>
      </div>

      {/* Timeline */}
      <div className="relative max-w-3xl mx-auto">
        {/* Central line */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block"
          style={{
            background: 'linear-gradient(180deg, transparent, rgba(59,130,246,0.4) 15%, rgba(139,92,246,0.4) 85%, transparent)',
          }}
        />

        <div className="flex flex-col gap-0">
          {journey.map((item, index) => {
            const Icon = iconMap[item.icon] || Code2;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                className="relative grid md:grid-cols-2 gap-4 md:gap-8 items-center py-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5%' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Mobile: single column layout */}
                <div className={`md:hidden flex gap-4 items-start`}>
                  {/* Year + icon */}
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <motion.div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${item.color}25, ${item.color}15)`,
                        border: `1px solid ${item.color}40`,
                      }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <Icon size={18} style={{ color: item.color }} />
                    </motion.div>
                    <div
                      className="w-px h-full min-h-[40px]"
                      style={{ background: `${item.color}30` }}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className="flex-1 p-4 rounded-2xl mb-2"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                        style={{
                          background: `${item.color}18`,
                          color: item.color,
                          border: `1px solid ${item.color}30`,
                        }}
                      >
                        {item.year}
                      </span>
                    </div>
                    <h3
                      className="font-semibold text-[#F8FAFC] mb-1.5 text-base"
                      style={{ fontFamily: '"Sora", sans-serif' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[#94A3B8] text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>

                {/* Desktop: alternating layout */}
                {/* Left side */}
                <div className={`hidden md:block ${isLeft ? '' : 'md:order-last'}`}>
                  {isLeft ? (
                    <motion.div
                      className="rounded-3xl p-6 ml-auto max-w-[340px] relative overflow-hidden"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        backdropFilter: 'blur(16px)',
                      }}
                      whileHover={{
                        borderColor: `${item.color}50`,
                        background: 'rgba(255,255,255,0.05)',
                        y: -6,
                        boxShadow: `0 20px 40px ${item.color}15`,
                      }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span
                        className="text-xs font-bold px-2.5 py-1 rounded-full inline-block mb-3"
                        style={{
                          background: `${item.color}18`,
                          color: item.color,
                          border: `1px solid ${item.color}30`,
                        }}
                      >
                        {item.year}
                      </span>
                      <h3
                        className="font-semibold text-[#F8FAFC] mb-2"
                        style={{ fontFamily: '"Sora", sans-serif' }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-[#94A3B8] text-sm leading-relaxed">{item.description}</p>
                    </motion.div>
                  ) : (
                    <div className="hidden md:block" />
                  )}
                </div>

                {/* Center icon — desktop only */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${item.color}25, ${item.color}15)`,
                      border: `2px solid ${item.color}50`,
                      boxShadow: `0 0 20px ${item.color}25`,
                    }}
                    whileHover={{ scale: 1.15, rotate: 8 }}
                    whileInView={{ scale: [0.5, 1.1, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  >
                    <Icon size={20} style={{ color: item.color }} />
                  </motion.div>
                </div>

                {/* Right side */}
                <div className={`hidden md:block ${!isLeft ? '' : 'md:order-last'}`}>
                  {!isLeft ? (
                    <motion.div
                      className="rounded-3xl p-6 mr-auto max-w-[340px] relative overflow-hidden"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        backdropFilter: 'blur(16px)',
                      }}
                      whileHover={{
                        borderColor: `${item.color}50`,
                        background: 'rgba(255,255,255,0.05)',
                        y: -6,
                        boxShadow: `0 20px 40px ${item.color}15`,
                      }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span
                        className="text-xs font-bold px-2.5 py-1 rounded-full inline-block mb-3"
                        style={{
                          background: `${item.color}18`,
                          color: item.color,
                          border: `1px solid ${item.color}30`,
                        }}
                      >
                        {item.year}
                      </span>
                      <h3
                        className="font-semibold text-[#F8FAFC] mb-2"
                        style={{ fontFamily: '"Sora", sans-serif' }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-[#94A3B8] text-sm leading-relaxed">{item.description}</p>
                    </motion.div>
                  ) : (
                    <div className="hidden md:block" />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default JourneySection;

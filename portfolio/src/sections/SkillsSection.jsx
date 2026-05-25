import { motion } from 'framer-motion';
import {
  Monitor, Server, Code2, Database, Cloud, Wrench,
} from 'lucide-react';
import { skills } from '../data/portfolioData';

const iconMap = {
  Monitor, Server, Code2, Database, Cloud, Wrench,
};

const colorToRGBA = (hex, alpha) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};

const SkillTag = ({ name, color }) => (
  <motion.div
    className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-default"
    style={{
      background: colorToRGBA(color, 0.08),
      border: `1px solid ${colorToRGBA(color, 0.2)}`,
      color: `${color}CC`,
    }}
    whileHover={{
      background: colorToRGBA(color, 0.15),
      borderColor: colorToRGBA(color, 0.4),
      color: color,
      scale: 1.03,
    }}
  >
    {name}
  </motion.div>
);

const SkillCard = ({ skill, index }) => {
  const Icon = iconMap[skill.icon] || Code2;

  return (
    <motion.div
      className="skill-card group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5%' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Card header */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
          style={{
            background: colorToRGBA(skill.color, 0.15),
            border: `1px solid ${colorToRGBA(skill.color, 0.25)}`,
          }}
        >
          <Icon size={18} style={{ color: skill.color }} />
        </div>
        <h3
          className="font-semibold text-lg"
          style={{
            fontFamily: '"Sora", sans-serif',
            color: '#F8FAFC',
          }}
        >
          {skill.category}
        </h3>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <SkillTag key={item} name={item} color={skill.color} />
        ))}
      </div>

      {/* Bottom gradient bar */}
      <div
        className="h-0.5 w-0 group-hover:w-full rounded-full mt-5 transition-all duration-500"
        style={{
          background: `linear-gradient(90deg, ${skill.color}, transparent)`,
        }}
      />
    </motion.div>
  );
};

const SkillsSection = () => (
  <section
    id="skills"
    className="py-24 lg:py-32 relative"
    style={{ fontFamily: '"Inter", sans-serif' }}
  >
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 80% 50%, rgba(139,92,246,0.04) 0%, transparent 70%)',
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
          Technical expertise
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
          Skills &{' '}
          <span
            style={{
              background: 'linear-gradient(to right, #10B981, #14B8A6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Technologies
          </span>
        </motion.h2>
        <motion.p
          className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          A curated set of tools and technologies I use to build scalable, production-grade applications.
        </motion.p>
      </div>

      {/* Skills grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((skill, index) => (
          <SkillCard key={skill.category} skill={skill} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;

import { motion } from 'framer-motion';
import { Code2, Star, GitFork, ExternalLink, Zap, Target, TrendingUp } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { codingProfiles } from '../data/portfolioData';

const StatPill = ({ label, value, color }) => (
  <div
    className="flex flex-col items-center px-4 py-3 rounded-xl"
    style={{
      background: `${color}10`,
      border: `1px solid ${color}25`,
    }}
  >
    <span className="text-xs text-[#64748B] mb-1">{label}</span>
    <span className="font-bold text-sm" style={{ color, fontFamily: '"Sora", sans-serif' }}>
      {value}
    </span>
  </div>
);

const GithubSection = () => (
  <section
    id="github"
    className="py-24 lg:py-32 relative"
    style={{ fontFamily: '"Inter", sans-serif' }}
  >
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse 60% 50% at 30% 60%, rgba(59,130,246,0.05) 0%, transparent 70%)',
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
          Coding activity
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
          GitHub &{' '}
          <span
            style={{
              background: 'linear-gradient(to right, #10B981, #14B8A6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Coding Profiles
          </span>
        </motion.h2>
      </div>

      {/* Cards grid */}
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* GitHub card */}
        <motion.div
          className="rounded-2xl p-6 flex flex-col gap-5"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ borderColor: 'rgba(59,130,246,0.3)', boxShadow: '0 0 30px rgba(59,130,246,0.08)' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <FaGithub size={20} className="text-[#F8FAFC]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#F8FAFC] text-sm" style={{ fontFamily: '"Sora", sans-serif' }}>
                  GitHub Profile
                </h3>
                <p className="text-xs text-[#64748B]">@{codingProfiles.github.username}</p>
              </div>
            </div>
            <motion.a
              href={codingProfiles.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit GitHub profile"
              className="flex items-center gap-1.5 text-xs text-[#64748B] hover:text-[#93C5FD] transition-colors"
              whileHover={{ x: 2 }}
            >
              Visit <ExternalLink size={12} />
            </motion.a>
          </div>

          {/* Stats pills */}
          <div className="grid grid-cols-2 gap-2.5">
            <StatPill label="Repositories" value={codingProfiles.github.stats.repos} color="#10B981" />
            <StatPill label="Contributions" value={codingProfiles.github.stats.contributions} color="#14B8A6" />
            <StatPill label="Stars" value={codingProfiles.github.stats.stars} color="#F59E0B" />
            <StatPill label="Followers" value={codingProfiles.github.stats.followers} color="#10B981" />
          </div>

          {/* GitHub stats image */}
          <div
            className="rounded-xl overflow-hidden p-3"
            style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${codingProfiles.github.username}&show_icons=true&theme=transparent&title_color=3B82F6&icon_color=8B5CF6&text_color=CBD5E1&bg_color=00000000&border_color=ffffff10&hide_border=false&count_private=true`}
              alt="GitHub Stats"
              className="w-full h-auto rounded-lg"
              loading="lazy"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>

          {/* Languages image */}
          <div
            className="rounded-xl overflow-hidden p-3"
            style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${codingProfiles.github.username}&layout=compact&theme=transparent&title_color=3B82F6&text_color=CBD5E1&bg_color=00000000&border_color=ffffff10&hide_border=false`}
              alt="Top Languages"
              className="w-full h-auto rounded-lg"
              loading="lazy"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>

          <motion.a
            href={codingProfiles.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center justify-center gap-2 text-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaGithub size={15} />
            View GitHub Profile
          </motion.a>
        </motion.div>

        {/* LeetCode card */}
        <motion.div
          className="rounded-2xl p-6 flex flex-col gap-5"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ borderColor: 'rgba(245,158,11,0.3)', boxShadow: '0 0 30px rgba(245,158,11,0.06)' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}
              >
                <Code2 size={20} className="text-amber-400" />
              </div>
              <div>
                <h3 className="font-semibold text-[#F8FAFC] text-sm" style={{ fontFamily: '"Sora", sans-serif' }}>
                  LeetCode Profile
                </h3>
                <p className="text-xs text-[#64748B]">@{codingProfiles.leetcode.username}</p>
              </div>
            </div>
            <motion.a
              href={codingProfiles.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit LeetCode profile"
              className="flex items-center gap-1.5 text-xs text-[#64748B] hover:text-amber-400 transition-colors"
              whileHover={{ x: 2 }}
            >
              Visit <ExternalLink size={12} />
            </motion.a>
          </div>

          {/* Stats highlight */}
          <div
            className="p-5 rounded-xl text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(251,191,36,0.05))',
              border: '1px solid rgba(245,158,11,0.2)',
            }}
          >
            <div
              className="text-4xl font-bold mb-1"
              style={{
                fontFamily: '"Sora", sans-serif',
                background: 'linear-gradient(135deg, #F59E0B, #FBBF24)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {codingProfiles.leetcode.stats.solved}
            </div>
            <div className="text-xs text-[#94A3B8] font-medium uppercase tracking-wider">Problems Solved</div>
          </div>

          {/* Difficulty breakdown */}
          <div className="grid grid-cols-3 gap-2.5">
            <StatPill label="Easy" value={codingProfiles.leetcode.stats.easy} color="#10B981" />
            <StatPill label="Medium" value={codingProfiles.leetcode.stats.medium} color="#F59E0B" />
            <StatPill label="Hard" value={codingProfiles.leetcode.stats.hard} color="#EF4444" />
          </div>

          {/* DSA topics */}
          <div className="space-y-2">
            <p className="text-xs text-[#64748B] font-semibold uppercase tracking-wider">Problem Categories</p>
            <div className="flex flex-wrap gap-1.5">
              {['Arrays', 'Strings', 'DP', 'Trees', 'Graphs', 'Sorting', 'BFS/DFS', 'Recursion'].map((topic) => (
                <span
                  key={topic}
                  className="text-xs px-2.5 py-1 rounded-full font-medium"
                  style={{
                    background: 'rgba(245,158,11,0.08)',
                    border: '1px solid rgba(245,158,11,0.2)',
                    color: '#FBBF24',
                  }}
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}>
            <TrendingUp size={14} className="text-emerald-400 shrink-0" />
            <span className="text-xs text-[#94A3B8]">Consistent daily practice — building algorithmic thinking</span>
          </div>

          <motion.a
            href={codingProfiles.leetcode.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center justify-center gap-2 text-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ borderColor: 'rgba(245,158,11,0.25)', color: '#FBBF24' }}
          >
            <Zap size={15} />
            View LeetCode Profile
          </motion.a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default GithubSection;

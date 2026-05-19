import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiUser, FiTarget, FiTrendingUp, FiAward, FiSearch, FiCheckCircle, FiMessageCircle } from 'react-icons/fi';
import { MdOutlinePsychology, MdOutlineTimelapse, MdOutlineLeaderboard } from 'react-icons/md';

const stats = [
  { label: 'Years Experience', value: '2+',     color: '#00f5ff', icon: FiAward },
  { label: 'Traffic Uplift',   value: '30%',    color: '#8b00ff', icon: FiTrendingUp },
  { label: 'Keyword Ranking',  value: 'Page 1', color: '#00ff88', icon: FiSearch },
  { label: 'Campaigns Run',    value: '10+',    color: '#ff006e', icon: FiTarget },
];

const personalSkills = [
  { label: 'Problem Solving',                icon: MdOutlinePsychology,  color: '#00f5ff' },
  { label: 'Leadership',                     icon: MdOutlineLeaderboard, color: '#8b00ff' },
  { label: 'Good Communication',             icon: FiMessageCircle,      color: '#00ff88' },
  { label: 'Time Management',                icon: MdOutlineTimelapse,   color: '#ff006e' },
  { label: 'Data Analysis & Reporting',      icon: FiTrendingUp,         color: '#00f5ff' },
  { label: 'Adaptability & Quick Learning',  icon: FiCheckCircle,        color: '#8b00ff' },
];

export default function About() {
  const ref     = useRef(null);
  const inView  = useInView(ref, { once: true, margin: '-80px' });
  const psRef   = useRef(null);
  const psInView = useInView(psRef, { once: true, margin: '-60px' });

  return (
    <section id="about" style={{ position: 'relative', zIndex: 1, padding: '100px 0' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(139,0,255,0.05) 0%, transparent 60%)', pointerEvents: 'none' }} />
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '60px' }}>
            <FiUser style={{ color: '#00f5ff', fontSize: '1.5rem' }} />
            <h2 className="section-title" style={{ marginBottom: 0 }}>About <span>Me</span></h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }} className="about-grid">
            {/* Left – career objective */}
            <motion.div initial={{ opacity: 0, x: -50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
              <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.75rem', color: '#00f5ff', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '20px' }}>&#47;&#47; Career Objective</div>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.7)', marginBottom: '20px' }}>
                Results-driven <span style={{ color: '#00f5ff', fontWeight: 600 }}>Digital Marketing Executive</span> with 2 years of experience in{' '}
                <span style={{ color: '#8b00ff', fontWeight: 600 }}>SEO, content strategy</span>, and paid advertising.
              </p>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.65)', marginBottom: '30px' }}>
                Proven ability to increase organic traffic, improve keyword rankings, and optimize Meta ad campaigns for lead generation.
                Skilled in analytics, on-page and technical SEO, and creating engaging marketing creatives using Canva.
                Seeking to contribute <span style={{ color: '#00ff88', fontWeight: 600 }}>data-driven strategies</span> to drive measurable growth in a forward-thinking organization.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {['SEO Expert', 'Meta Ads', 'Local SEO', 'Technical SEO', 'Analytics', 'Canva Design'].map(tag => (
                  <span key={tag} style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.68rem', padding: '5px 12px', borderRadius: '4px', border: '1px solid rgba(0,245,255,0.3)', color: '#00f5ff', background: 'rgba(0,245,255,0.05)', letterSpacing: '0.05em' }}>{tag}</span>
                ))}
              </div>
            </motion.div>

            {/* Right – stats */}
            <motion.div initial={{ opacity: 0, x: 50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.15 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {stats.map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.04, y: -4 }}
                      style={{ padding: '28px 20px', background: `${stat.color}07`, border: `1px solid ${stat.color}22`, borderRadius: '12px', textAlign: 'center', position: 'relative', overflow: 'hidden', cursor: 'none' }}>
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${stat.color}, transparent)` }} />
                      <Icon style={{ color: stat.color, fontSize: '1.4rem', display: 'block', margin: '0 auto 10px' }} />
                      <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.8rem', fontWeight: 900, color: stat.color, lineHeight: 1, marginBottom: '6px', filter: `drop-shadow(0 0 8px ${stat.color}44)` }}>{stat.value}</div>
                      <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{stat.label}</div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Personal Skills */}
        <motion.div ref={psRef}
          initial={{ opacity: 0, y: 40 }}
          animate={psInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginTop: '80px' }}>
          <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.75rem', color: '#00f5ff', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '28px' }}>&#47;&#47; Personal Skills</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '14px' }}>
            {personalSkills.map((ps, i) => {
              const PSIcon = ps.icon;
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={psInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.08 + 0.2 }}
                  whileHover={{ borderColor: `${ps.color}55`, y: -3, boxShadow: `0 8px 24px ${ps.color}18` }}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 18px', background: `${ps.color}06`, border: `1px solid ${ps.color}22`, borderRadius: '10px', transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '3px', background: ps.color, borderRadius: '10px 0 0 10px', opacity: 0.7 }} />
                  <PSIcon style={{ color: ps.color, fontSize: '1.15rem', flexShrink: 0 }} />
                  <span style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: '0.88rem', color: 'rgba(255,255,255,0.8)' }}>{ps.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}

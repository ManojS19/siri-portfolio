import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiAward, FiBook, FiCalendar, FiCheckCircle, FiStar, FiTrendingUp, FiTarget, FiFileText } from 'react-icons/fi';
import { MdOutlineSchool, MdOutlineMenuBook } from 'react-icons/md';

const education = [
  {
    degree: 'MBA',
    field: 'HR / Finance',
    institution: 'UBDT Engineering College of Davanagere',
    location: 'Davanagere, Karnataka',
    period: 'May 2023',
    cgpa: '7.89',
    color: '#00f5ff',
    Icon: MdOutlineSchool,
  },
  {
    degree: 'B.COM',
    field: 'Commerce',
    institution: 'SAVT Govt First Grade College Kudligi',
    location: 'Kudligi, Karnataka',
    period: 'June 2021',
    cgpa: '7.77',
    color: '#8b00ff',
    Icon: MdOutlineMenuBook,
  },
];

const academicProjects = [
  {
    title: 'Internship',
    subtitle: 'PVC Agritech Davanagere',
    desc: 'Completed industrial internship at PVC Agritech, Davanagere — gaining hands-on exposure to business operations and organizational processes.',
    color: '#00ff88',
    icon: FiFileText,
  },
  {
    title: 'Major Project',
    subtitle: 'Recruitment and Selection Process — Bangalore',
    desc: 'Conducted an in-depth major project analyzing the end-to-end recruitment and selection process, with a focus on organizational effectiveness and HR best practices in Bangalore.',
    color: '#ffa500',
    icon: FiFileText,
  },
];

const achievements = [
  {
    title: 'Keyword Ranking Achievement',
    subtitle: 'Page 5 → Page 1 in 3 Months',
    desc: 'Moved "Top Engineering Colleges in Bangalore" from page 5 to page 1 on Google within 3 months through strategic on-page and off-page SEO on GetMyCollege.',
    color: '#00f5ff',
    icon: FiTrendingUp,
  },
  {
    title: 'Traffic Uplift',
    subtitle: '20–30% Average Organic Growth',
    desc: 'Contributed to a consistent 20–30% organic traffic increase across client websites through comprehensive SEO audits and optimization strategies.',
    color: '#8b00ff',
    icon: FiStar,
  },
  {
    title: 'Meta Ads Campaign Execution',
    subtitle: 'Lead Generation & Brand Awareness',
    desc: 'Executed multiple Meta Ads campaigns for GetMyCollege delivering measurable improvements in lead generation and brand visibility.',
    color: '#00ff88',
    icon: FiTarget,
  },
  {
    title: 'MBA — HR / Finance',
    subtitle: 'UBDT Engineering College · CGPA 7.89',
    desc: 'Completed MBA with dual specialization in HR and Finance from UBDT Engineering College of Davanagere with strong academic performance.',
    color: '#ff006e',
    icon: FiAward,
  },
];

export default function EducationAchievements() {
  const eduRef    = useRef(null);
  const eduInView = useInView(eduRef, { once: true });
  const projRef   = useRef(null);
  const projInView = useInView(projRef, { once: true });
  const achRef    = useRef(null);
  const achInView = useInView(achRef, { once: true });

  return (
    <>
      {/* ── Education ── */}
      <section id="education" style={{ position: 'relative', zIndex: 1, padding: '100px 0' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 50%, rgba(0,102,255,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="container">
          <motion.div ref={eduRef} initial={{ opacity: 0, y: 30 }} animate={eduInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: '60px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <FiBook style={{ color: '#00f5ff', fontSize: '1.5rem' }} />
              <h2 className="section-title" style={{ marginBottom: 0 }}>Academic <span>Qualifications</span></h2>
            </div>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', maxWidth: '820px' }}>
            {education.map((edu, i) => {
              const EduIcon = edu.Icon;
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 50 }}
                  animate={eduInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.15 }}
                  whileHover={{ borderColor: `${edu.color}55`, boxShadow: `0 20px 50px ${edu.color}15`, y: -6 }}
                  style={{ padding: '36px', background: `${edu.color}06`, border: `1px solid ${edu.color}22`, borderRadius: '16px', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(10px)', transition: 'all 0.3s ease' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${edu.color}, ${edu.color}33, transparent)` }} />
                  <div style={{ position: 'absolute', top: 0, right: 0, width: 100, height: 100, background: `radial-gradient(circle at top right, ${edu.color}10, transparent)` }} />
                  <div style={{ width: '52px', height: '52px', background: `${edu.color}12`, border: `1px solid ${edu.color}35`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                    <EduIcon style={{ color: edu.color, fontSize: '1.6rem' }} />
                  </div>
                  <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.6rem', fontWeight: 900, color: edu.color, letterSpacing: '0.05em', marginBottom: '4px' }}>{edu.degree}</div>
                  <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: '1rem', color: 'rgba(255,255,255,0.85)', marginBottom: '12px' }}>{edu.field}</div>
                  <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '20px', lineHeight: 1.6 }}>
                    {edu.institution}<br />
                    <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem' }}>{edu.location}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'Share Tech Mono, monospace', fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)' }}>
                      <FiCalendar style={{ fontSize: '0.7rem' }} /> {edu.period}
                    </span>
                    <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.88rem', fontWeight: 700, color: edu.color, padding: '4px 12px', border: `1px solid ${edu.color}44`, borderRadius: '20px', background: `${edu.color}10` }}>
                      CGPA {edu.cgpa}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Academic Projects ── */}
      <section id="academic-projects" style={{ position: 'relative', zIndex: 1, padding: '60px 0 80px' }}>
        <div className="container">
          <motion.div ref={projRef} initial={{ opacity: 0, y: 30 }} animate={projInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <FiFileText style={{ color: '#00ff88', fontSize: '1.5rem' }} />
              <h2 className="section-title" style={{ marginBottom: 0 }}>Academic <span>Projects</span></h2>
            </div>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', maxWidth: '820px' }}>
            {academicProjects.map((ap, i) => {
              const APIcon = ap.icon;
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={projInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.12, duration: 0.6 }}
                  whileHover={{ borderColor: `${ap.color}55`, y: -4, boxShadow: `0 12px 40px ${ap.color}15` }}
                  style={{ padding: '28px', background: `${ap.color}06`, border: `1px solid ${ap.color}22`, borderRadius: '12px', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(10px)', transition: 'all 0.3s ease' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${ap.color}, transparent)` }} />
                  <div style={{ width: '44px', height: '44px', background: `${ap.color}15`, border: `1px solid ${ap.color}33`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                    <APIcon style={{ color: ap.color, fontSize: '1.2rem' }} />
                  </div>
                  <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', color: ap.color, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '6px' }}>{ap.title}</div>
                  <h4 style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '10px', lineHeight: 1.3 }}>{ap.subtitle}</h4>
                  <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>{ap.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Achievements ── */}
      <section id="achievements" style={{ position: 'relative', zIndex: 1, padding: '60px 0 100px' }}>
        <div className="container">
          <motion.div ref={achRef} initial={{ opacity: 0, y: 30 }} animate={achInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: '50px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <FiAward style={{ color: '#00f5ff', fontSize: '1.5rem' }} />
              <h2 className="section-title" style={{ marginBottom: 0 }}>Achievements & <span>Highlights</span></h2>
            </div>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {achievements.map((ach, i) => {
              const Icon = ach.icon;
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={achInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ borderColor: `${ach.color}55`, boxShadow: `0 10px 40px ${ach.color}15`, y: -4 }}
                  style={{ padding: '24px', background: `${ach.color}06`, border: `1px solid ${ach.color}22`, borderRadius: '12px', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(10px)', transition: 'all 0.3s ease' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${ach.color}, transparent)` }} />
                  <div style={{ width: '44px', height: '44px', background: `${ach.color}15`, border: `1px solid ${ach.color}33`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                    <Icon style={{ color: ach.color, fontSize: '1.2rem' }} />
                  </div>
                  <h4 style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#fff', marginBottom: '4px', lineHeight: 1.3 }}>{ach.title}</h4>
                  <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', color: ach.color, letterSpacing: '0.08em', marginBottom: '10px' }}>{ach.subtitle}</div>
                  <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>{ach.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

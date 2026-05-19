import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiBriefcase, FiCalendar, FiMapPin, FiArrowRight } from 'react-icons/fi';

const experiences = [
  {
    company: 'SN Info Systems',
    role: 'SEO Analyst',
    project: 'Real Project: GetMyCollege — Digital Marketing & SEO',
    location: 'Bangalore, India',
    period: 'November 2024 – Present',
    type: 'Current · 2 Years',
    color: '#00f5ff',
    colorBg: 'rgba(0,245,255,0.07)',
    points: [
      'Conducted comprehensive SEO audits for GetMyCollege website, identifying technical issues, on-page gaps, and optimization opportunities that drove a 20–30% growth in organic traffic.',
      'Performed advanced keyword research and search intent mapping, aligning high-conversion keywords with strategic landing pages and blog content.',
      'Optimized website pages, blogs, and service content using SEO best practices, improving relevance, readability, and search engine visibility.',
      'Built and analyzed monthly SEO performance dashboards using Google Analytics 4 and Looker Studio, tracking traffic growth, keyword rankings, and conversion insights.',
      'Executed off-page SEO strategies including backlink analysis, guest posting, and outreach campaigns, strengthening domain authority and link profile.',
      'Conducted competitive backlink analysis using Ahrefs, identifying high-value link-building opportunities and improving SEO strategy.',
      'Managed and optimized Meta Ads (Facebook & Instagram) campaigns for lead generation, audience targeting, and performance improvement.',
      'Designed high-quality marketing creatives and ad posters using Canva, ensuring strong brand consistency and campaign engagement.',
      'Achieved significant keyword ranking improvements — moved competitive terms like "Top Engineering Colleges in Bangalore" from page 5 to page 1 within 3 months.',
    ],
  },
  {
    company: 'Primex Plastic Pvt Ltd',
    role: 'HR Recruiter',
    project: null,
    location: 'Bangalore, India',
    period: 'November 2023 – 2024',
    type: 'Previous · 6 Months',
    color: '#8b00ff',
    colorBg: 'rgba(139,0,255,0.07)',
    points: [
      'Handled end-to-end recruitment process including sourcing, screening, interviewing, and onboarding candidates for various positions.',
      'Posted job requirements on job portals, social media platforms, and internal referrals to attract suitable candidates.',
      'Coordinated with department heads to understand manpower requirements and ensure timely hiring as per business needs.',
      'Maintained and updated employee databases, interview records, and recruitment reports for HR documentation.',
    ],
  },
];

function ExperienceCard({ exp, index }) {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: 'easeOut' }}
      whileHover={{ borderColor: exp.color + '66', boxShadow: `0 0 30px ${exp.color}22`, y: -4 }}
      style={{ position: 'relative', padding: '32px', background: exp.colorBg, border: `1px solid ${exp.color}22`, borderRadius: '12px', backdropFilter: 'blur(10px)', marginBottom: '24px', overflow: 'hidden', transition: 'all 0.3s ease' }}>

      {/* Corner decorations */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: 14, height: 14, borderTop: `2px solid ${exp.color}88`, borderLeft: `2px solid ${exp.color}88` }} />
      <div style={{ position: 'absolute', bottom: 0, right: 0, width: 14, height: 14, borderBottom: `2px solid ${exp.color}88`, borderRight: `2px solid ${exp.color}88` }} />
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '3px', background: `linear-gradient(180deg, ${exp.color}, transparent)`, borderRadius: '12px 0 0 12px' }} />

      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '16px', paddingLeft: '16px' }}>
        <div>
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>{exp.company}</div>
          <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '0.95rem', fontWeight: 600, color: exp.color, marginBottom: '8px' }}>{exp.role}</div>
          {exp.project && (
            <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.7rem', color: `${exp.color}cc`, letterSpacing: '0.08em', marginBottom: '8px', padding: '4px 10px', border: `1px solid ${exp.color}33`, borderRadius: '4px', display: 'inline-block', background: `${exp.color}08` }}>
              &#9654; {exp.project}
            </div>
          )}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontFamily: 'Share Tech Mono, monospace', fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)' }}><FiCalendar style={{ fontSize: '0.7rem' }} /> {exp.period}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontFamily: 'Share Tech Mono, monospace', fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)' }}><FiMapPin style={{ fontSize: '0.7rem' }} /> {exp.location}</span>
          </div>
        </div>
        <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', padding: '4px 10px', borderRadius: '4px', border: `1px solid ${exp.color}44`, color: exp.color, background: exp.colorBg, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{exp.type}</span>
      </div>

      {/* Bullet points */}
      <div style={{ paddingLeft: '16px' }}>
        {exp.points.map((point, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: index * 0.15 + i * 0.05 + 0.3 }}
            style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '10px' }}>
            <FiArrowRight style={{ color: exp.color, fontSize: '0.8rem', marginTop: '4px', flexShrink: 0 }} />
            <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>{point}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="experience" style={{ position: 'relative', zIndex: 1, padding: '100px 0' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,245,255,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px', pointerEvents: 'none' }} />
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '60px' }}>
            <FiBriefcase style={{ color: '#00f5ff', fontSize: '1.5rem' }} />
            <h2 className="section-title" style={{ marginBottom: 0 }}>Work <span>Experience</span></h2>
          </div>
        </motion.div>
        {experiences.map((exp, i) => <ExperienceCard key={i} exp={exp} index={i} />)}
      </div>
    </section>
  );
}

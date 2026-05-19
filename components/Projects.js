import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiFolder, FiTrendingUp, FiUsers, FiEye, FiTarget, FiArrowRight, FiGlobe } from 'react-icons/fi';
import { MdOutlineSearch } from 'react-icons/md';

const projects = [
  {
    title: 'GetMyCollege — SEO Growth Campaign',
    subtitle: 'Organic Traffic Growth · Keyword Rankings · Technical SEO',
    company: 'SN Info Systems',
    role: 'SEO Analyst',
    color: '#00f5ff',
    colorBg: 'rgba(0,245,255,0.06)',
    icon: MdOutlineSearch,
    tags: ['On-Page SEO', 'Off-Page SEO', 'Google Search Console', 'Ahrefs', 'GA4', 'Looker Studio'],
    problem: 'GetMyCollege website faced weak organic visibility, with target keywords like "Top Engineering Colleges in Bangalore" buried on page 5 and insufficient organic traffic.',
    actions: [
      'Conducted comprehensive SEO audits identifying technical issues, on-page gaps, and optimization opportunities across the GetMyCollege website.',
      'Performed advanced keyword research and search intent mapping, aligning high-conversion keywords with strategic landing pages and blog content.',
      'Optimized website pages, blogs, and service content with SEO best practices — improving relevance, readability, and search engine visibility.',
      'Built and analyzed monthly SEO performance dashboards using Google Analytics 4 and Looker Studio, tracking traffic growth, keyword rankings, and conversion insights.',
      'Executed off-page SEO including backlink analysis, guest posting, and outreach campaigns to strengthen domain authority.',
      'Conducted competitive backlink analysis using Ahrefs to identify high-value link-building opportunities.',
    ],
    results: [
      { label: 'Ranking Jump',   value: 'P5→P1',  icon: FiTrendingUp },
      { label: 'Time Frame',     value: '3 Months', icon: FiTarget },
      { label: 'Traffic Uplift', value: '20–30%',   icon: FiEye },
      { label: 'Organic Leads',  value: 'Increased', icon: FiUsers },
    ],
    highlight: 'Moved competitive keyword "Top Engineering Colleges in Bangalore" from page 5 to page 1 on Google within 3 months through targeted on-page and off-page SEO strategies.',
  },
  {
    title: 'GetMyCollege — Meta Ads Lead Generation',
    subtitle: 'Paid Advertising · Lead Generation · Brand Awareness',
    company: 'SN Info Systems',
    role: 'Digital Marketing Executive',
    color: '#8b00ff',
    colorBg: 'rgba(139,0,255,0.06)',
    icon: FiUsers,
    tags: ['Meta Ads', 'Facebook Ads', 'Instagram Ads', 'Lead Generation', 'Canva Creatives', 'Audience Targeting'],
    problem: 'GetMyCollege needed stronger paid lead generation across Facebook and Instagram to supplement organic growth with measurable admissions inquiries.',
    actions: [
      'Managed and optimized Meta Ads (Facebook & Instagram) campaigns for lead generation, audience targeting, and performance improvement.',
      'Designed high-quality marketing creatives and ad posters using Canva, ensuring strong brand consistency and campaign engagement.',
      'Built segmented audiences targeting students by age, location, and interests relevant to engineering college admissions.',
      'Monitored ad performance daily — adjusting bids, creatives, and audiences based on CTR, CPL, and conversion data.',
      'Reported campaign results through GA4 and Looker Studio dashboards highlighting key performance metrics.',
    ],
    results: [
      { label: 'Leads Generated', value: 'Increased',  icon: FiTarget },
      { label: 'Ad Creatives',    value: '20+',         icon: FiFolder },
      { label: 'Brand Awareness', value: 'Improved',   icon: FiEye },
      { label: 'Cost Efficiency', value: 'Optimized',  icon: FiTrendingUp },
    ],
    highlight: 'Delivered consistent lead generation for GetMyCollege through Meta Ads with optimized targeting, Canva creatives, and weekly performance tuning.',
  },
  {
    title: 'GetMyCollege — Technical SEO & Site Audit',
    subtitle: 'Core Web Vitals · Crawl Optimization · Redirect Management',
    company: 'SN Info Systems',
    role: 'SEO Analyst',
    color: '#00ff88',
    colorBg: 'rgba(0,255,136,0.06)',
    icon: FiGlobe,
    tags: ['Technical SEO', 'Sitebulb', 'Schema Markup', 'Core Web Vitals', 'Redirect Management', 'Page Speed'],
    problem: 'GetMyCollege website had critical technical issues — slow load times, mobile usability failures, improper indexing, broken links, and missing structured data.',
    actions: [
      'Conducted full technical SEO audits using Sitebulb and Google Search Console to identify crawl errors and indexing issues.',
      'Fixed mobile usability issues, implemented schema markup (structured data), and optimized Sitemap.xml and Robots.txt.',
      'Resolved canonicalization issues, duplicate content problems, and managed 301/302 redirect chains.',
      'Fixed broken links and implemented HTTPS & security checks for improved trust signals.',
      'Monitored Core Web Vitals (LCP, FID, CLS) and drove improvements through image compression, code optimization, and page speed enhancements.',
      'Performed XML sitemap optimization to ensure all priority pages were properly indexed.',
    ],
    results: [
      { label: 'Crawl Errors',  value: 'Fixed',    icon: FiTarget },
      { label: 'CWV Score',     value: 'Improved', icon: FiTrendingUp },
      { label: 'Indexing Rate', value: 'Increased', icon: FiEye },
      { label: 'Mobile Score',  value: 'Passed',   icon: FiUsers },
    ],
    highlight: 'Resolved critical technical SEO issues on GetMyCollege driving measurable improvements in crawlability, indexation, and Core Web Vitals scores.',
  },
];

function ProjectCard({ project, index }) {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const Icon   = project.icon;

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      whileHover={{ borderColor: project.color + '55', boxShadow: `0 20px 60px ${project.color}15`, y: -6 }}
      style={{ background: project.colorBg, border: `1px solid ${project.color}22`, borderRadius: '16px', padding: '36px', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(10px)', transition: 'all 0.3s ease', marginBottom: '30px' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${project.color}, transparent)` }} />
      <div style={{ position: 'absolute', top: 0, right: 0, width: 80, height: 80, background: `radial-gradient(circle at top right, ${project.color}12, transparent)` }} />

      {/* Card header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '20px' }}>
        <div style={{ width: '48px', height: '48px', background: `${project.color}15`, border: `1px solid ${project.color}33`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon style={{ color: project.color, fontSize: '1.4rem' }} />
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{project.title}</h3>
          <div style={{ fontSize: '0.85rem', color: project.color, fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, marginBottom: '4px' }}>{project.subtitle}</div>
          <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)' }}>{project.company} · {project.role}</div>
        </div>
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
        {project.tags.map(tag => (
          <span key={tag} style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', padding: '3px 9px', borderRadius: '4px', border: `1px solid ${project.color}33`, color: project.color, background: `${project.color}08` }}>{tag}</span>
        ))}
      </div>

      {/* Problem */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', color: project.color, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '8px' }}>&#47;&#47; Problem</div>
        <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{project.problem}</p>
      </div>

      {/* Actions */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', color: project.color, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '10px' }}>&#47;&#47; Action Taken</div>
        {project.actions.map((action, i) => (
          <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'flex-start' }}>
            <FiArrowRight style={{ color: project.color, fontSize: '0.75rem', marginTop: '4px', flexShrink: 0 }} />
            <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>{action}</span>
          </div>
        ))}
      </div>

      {/* Results */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', color: project.color, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '14px' }}>&#47;&#47; Results</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '12px' }}>
          {project.results.map((result, i) => {
            const RIcon = result.icon;
            return (
              <motion.div key={i}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: index * 0.12 + i * 0.08 + 0.4 }}
                style={{ padding: '12px', background: `${project.color}08`, border: `1px solid ${project.color}22`, borderRadius: '8px', textAlign: 'center' }}>
                <RIcon style={{ color: project.color, fontSize: '1rem', marginBottom: '4px', display: 'block', margin: '0 auto 4px' }} />
                <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.95rem', fontWeight: 700, color: project.color, marginBottom: '2px' }}>{result.value}</div>
                <div style={{ fontSize: '0.66rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{result.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Highlight quote */}
      <div style={{ padding: '12px 16px', borderLeft: `2px solid ${project.color}`, background: `${project.color}05`, borderRadius: '0 8px 8px 0' }}>
        <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, fontStyle: 'italic' }}>"{project.highlight}"</p>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="projects" style={{ position: 'relative', zIndex: 1, padding: '100px 0' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 80% 50%, rgba(139,0,255,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: '60px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <FiFolder style={{ color: '#8b00ff', fontSize: '1.5rem' }} />
            <h2 className="section-title" style={{ marginBottom: 0 }}>Featured <span>Projects</span></h2>
          </div>
          <p style={{ marginTop: '30px', fontSize: '1rem', color: 'rgba(255,255,255,0.5)', maxWidth: '600px', lineHeight: 1.7 }}>
            Real campaigns on <span style={{ color: '#00f5ff' }}>GetMyCollege</span> — measurable SEO growth, paid ads, and technical optimizations backed by data.
          </p>
        </motion.div>
        {projects.map((project, i) => <ProjectCard key={i} project={project} index={i} />)}
      </div>
    </section>
  );
}

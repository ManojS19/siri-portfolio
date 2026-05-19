import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiZap, FiGlobe, FiSearch, FiTool, FiSettings, FiMonitor, FiLink } from 'react-icons/fi';
import { MdCampaign, MdOutlineDesignServices, MdOutlineBarChart, MdOutlineMap, MdOutlineDesktopMac } from 'react-icons/md';

const skillGroups = [
  {
    id: 'seo',
    title: 'SEO Mastery',
    subtitle: 'On-Page · Off-Page · Technical',
    color: '#00f5ff',
    icon: FiSearch,
    skills: [
      { name: 'On-Page SEO',        desc: 'Meta, Schema, Internal Linking, CWV',         level: 90 },
      { name: 'Technical SEO',       desc: 'Sitemap, Robots.txt, HTTPS, Redirects',       level: 88 },
      { name: 'Off-Page SEO',        desc: 'Link Building, Guest Posting, DA Growth',     level: 85 },
      { name: 'Keyword Research',    desc: 'Planner, Ahrefs, Ubersuggest, Intent Mapping', level: 89 },
      { name: 'Backlink Strategy',   desc: 'Outreach, Broken Link, Digital PR, Disavow',  level: 83 },
      { name: 'Page Speed & CWV',    desc: 'LCP, FID, CLS, Image & Code Optimization',    level: 85 },
    ],
  },
  {
    id: 'localseo',
    title: 'Local SEO',
    subtitle: 'GBP · Citations · Map Rankings',
    color: '#00ff88',
    icon: MdOutlineMap,
    skills: [
      { name: 'Google Business Profile', desc: 'GBP Optimization & Management',          level: 84 },
      { name: 'Local Citations',          desc: 'Directory & NAP Consistency',            level: 82 },
      { name: 'Map Ranking Strategies',   desc: 'Proximity, Reviews, Local Signals',      level: 80 },
      { name: 'NAP Consistency',          desc: 'Name, Address, Phone Accuracy',          level: 85 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Analytics · SEO Tools · Reporting',
    color: '#8b00ff',
    icon: FiTool,
    skills: [
      { name: 'Google Search Console', desc: 'Indexing, Performance, Errors',            level: 92 },
      { name: 'Ahrefs',                desc: 'Backlinks, Keywords, Site Audit',           level: 87 },
      { name: 'Sitebulb',              desc: 'Technical site crawl & audits',             level: 84 },
      { name: 'GA4 & Tag Manager',     desc: 'Traffic, Conversions, Events',              level: 86 },
      { name: 'Looker Studio',         desc: 'Custom SEO & Marketing dashboards',         level: 82 },
      { name: 'Bing Webmaster Tools',  desc: 'Bing indexing & performance',               level: 78 },
    ],
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    subtitle: 'Paid Ads · Social · Content',
    color: '#ff006e',
    icon: MdCampaign,
    skills: [
      { name: 'Meta Ads Manager',    desc: 'FB & IG Lead Gen, Audience Targeting',       level: 88 },
      { name: 'Content Marketing',   desc: 'Blogs, Articles, User Intent Mapping',       level: 87 },
      { name: 'Social Media Mktg',   desc: 'Facebook, Instagram, LinkedIn, YT, Twitter', level: 85 },
      { name: 'Email Marketing',     desc: 'Campaigns & Automation',                     level: 78 },
      { name: 'WhatsApp Marketing',  desc: 'Broadcast & Engagement Campaigns',           level: 75 },
      { name: 'Performance Mktg',    desc: 'CRO, Traffic Monitoring, Ranking Tracking',  level: 82 },
    ],
  },
  {
    id: 'design',
    title: 'Canva Design & Editing',
    subtitle: 'Creatives · Banners · Posters',
    color: '#ffa500',
    icon: MdOutlineDesignServices,
    skills: [
      { name: 'Social Media Creatives', desc: 'Instagram & Facebook post design',        level: 92 },
      { name: 'Ad Banner Design',        desc: 'Campaign banners & display ads',         level: 90 },
      { name: 'Thumbnail & Poster',      desc: 'YouTube thumbnails & event posters',     level: 88 },
      { name: 'Brand Consistency',       desc: 'Visual identity across campaigns',       level: 87 },
    ],
  },
  {
    id: 'tech',
    title: 'Technical & Office Skills',
    subtitle: 'MS Office · Tally · Reporting',
    color: '#00c8ff',
    icon: MdOutlineDesktopMac,
    skills: [
      { name: 'MS Office Suite',  desc: 'Word, Excel, PowerPoint, Outlook',              level: 85 },
      { name: 'Basic Tally',      desc: 'Accounting & financial data entry',             level: 65 },
      { name: 'SEO Audit Reports',desc: 'Performance analysis & reporting',              level: 90 },
      { name: 'Data Analysis',    desc: 'Spreadsheets, dashboards, insights',            level: 82 },
    ],
  },
];

const languages = [
  { lang: 'English', level: 'Fluent',  pct: 88,  color: '#00f5ff' },
  { lang: 'Kannada', level: 'Native',  pct: 100, color: '#8b00ff' },
  { lang: 'Telugu',  level: 'Fluent',  pct: 82,  color: '#00ff88' },
];

const toolSets = [
  { label: 'SEO TOOLS',      color: '#00f5ff', tools: ['Ahrefs', 'Sitebulb', 'Ubersuggest', 'Google Search Console', 'Bing Webmaster Tools'] },
  { label: 'ANALYTICS',      color: '#8b00ff', tools: ['Google Analytics 4', 'Google Tag Manager', 'Looker Studio', 'Meta Ads Manager'] },
  { label: 'OFF-PAGE SEO',   color: '#00ff88', tools: ['Link Building', 'Guest Posting', 'Directory Submissions', 'Social Bookmarking', 'Forum Submissions', 'Business Listings'] },
  { label: 'LOCAL SEO',      color: '#ffa500', tools: ['Google Business Profile', 'Local Citations', 'Map Ranking Strategies', 'NAP Consistency'] },
  { label: 'CONTENT & ADS',  color: '#ff006e', tools: ['Content Marketing', 'Email Marketing', 'WhatsApp Marketing', 'Canva', 'Meta Ads'] },
  { label: 'TECHNICAL',      color: '#00c8ff', tools: ['Schema Markup', 'Core Web Vitals', 'Redirect Management (301/302)', 'Broken Link Fixing', 'XML Sitemap Optimization', 'HTTPS & Security Checks', 'Page Speed Optimization', 'MS Office', 'Basic Tally'] },
];

function HexSkillCard({ skill, color, index, inView }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 30 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ type: 'spring', stiffness: 120, damping: 14, delay: index * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: 'none', position: 'relative' }}>
      <motion.div
        animate={{
          borderColor: hovered ? color : `${color}25`,
          boxShadow: hovered ? `0 0 30px ${color}44, 0 0 60px ${color}18, inset 0 0 20px ${color}08` : `0 0 0px transparent`,
          background: hovered ? `linear-gradient(145deg, ${color}12, ${color}04)` : 'linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
        }}
        transition={{ duration: 0.3 }}
        style={{ padding: '22px 16px', border: `1px solid ${color}25`, borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Corner brackets */}
        {[['top','left'],['top','right'],['bottom','left'],['bottom','right']].map(([v,h],ci) => (
          <div key={ci} style={{ position: 'absolute', [v]: 6, [h]: 6, width: 10, height: 10,
            [`border${v.charAt(0).toUpperCase()+v.slice(1)}`]: `1.5px solid ${color}`,
            [`border${h.charAt(0).toUpperCase()+h.slice(1)}`]: `1.5px solid ${color}`,
            opacity: hovered ? 1 : 0.4, transition: 'opacity 0.3s' }} />
        ))}
        {/* Scan line */}
        {hovered && (
          <motion.div
            initial={{ top: '-100%' }} animate={{ top: '200%' }} transition={{ duration: 1, ease: 'linear' }}
            style={{ position: 'absolute', left: 0, right: 0, height: '1px', background: `linear-gradient(90deg, transparent, ${color}, transparent)`, zIndex: 1 }} />
        )}
        {/* Circular SVG ring */}
        <div style={{ position: 'relative', width: 64, height: 64, marginBottom: 14 }}>
          <svg width="64" height="64" style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}>
            <circle cx="32" cy="32" r="28" fill="none" stroke={`${color}18`} strokeWidth="3" />
            <motion.circle cx="32" cy="32" r="28" fill="none" stroke={color} strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 28}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 28 }}
              animate={inView ? { strokeDashoffset: 2 * Math.PI * 28 * (1 - skill.level / 100) } : {}}
              transition={{ duration: 1.2, delay: index * 0.07 + 0.3, ease: 'easeOut' }}
              style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.72rem', fontWeight: 700, color, lineHeight: 1 }}>{skill.level}%</span>
          </div>
        </div>
        <h4 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '0.88rem', fontWeight: 700, color: '#fff', marginBottom: '5px', lineHeight: 1.2 }}>{skill.name}</h4>
        <p style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.62rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.4 }}>{skill.desc}</p>
        <div style={{ position: 'absolute', bottom: 0, left: 0, height: '2px', width: `${skill.level}%`, background: `linear-gradient(90deg, ${color}55, ${color})`, boxShadow: `0 0 8px ${color}` }} />
      </motion.div>
    </motion.div>
  );
}

function SkillGroup({ group, index }) {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const Icon   = group.icon;
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      style={{ marginBottom: '50px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px', padding: '16px 24px', background: `linear-gradient(135deg, ${group.color}10, transparent)`, border: `1px solid ${group.color}30`, borderRadius: '12px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: `linear-gradient(90deg, ${group.color}, transparent)` }} />
        <div style={{ width: 40, height: 40, background: `${group.color}15`, border: `1px solid ${group.color}40`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon style={{ color: group.color, fontSize: '1.2rem' }} />
        </div>
        <div>
          <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.05rem', fontWeight: 800, color: group.color, letterSpacing: '0.1em', textTransform: 'uppercase', textShadow: `0 0 15px ${group.color}55`, marginBottom: 2 }}>{group.title}</h3>
          <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em' }}>{group.subtitle}</span>
        </div>
        <div style={{ marginLeft: 'auto', fontFamily: 'Share Tech Mono, monospace', fontSize: '0.6rem', color: `${group.color}66`, letterSpacing: '0.2em' }}>
          [{group.skills.length} SKILLS]
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '14px' }}>
        {group.skills.map((skill, si) => (
          <HexSkillCard key={si} skill={skill} color={group.color} index={si} inView={inView} />
        ))}
      </div>
    </motion.div>
  );
}

function ToolBadge({ name, color, delay, inView }) {
  const [h, setH] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ type: 'spring', delay }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ padding: '8px 16px', border: `1px solid ${h ? color : color + '44'}`, borderRadius: '6px', background: h ? `${color}12` : `${color}05`, fontFamily: 'Share Tech Mono, monospace', fontSize: '0.72rem', color: h ? color : `${color}bb`, letterSpacing: '0.08em', cursor: 'none', transition: 'all 0.25s ease', boxShadow: h ? `0 0 12px ${color}33` : 'none', whiteSpace: 'nowrap' }}>
      {name}
    </motion.div>
  );
}

export default function Skills() {
  const ref      = useRef(null);
  const inView   = useInView(ref, { once: true });
  const toolRef  = useRef(null);
  const toolInView = useInView(toolRef, { once: true, margin: '-50px' });
  const langRef  = useRef(null);
  const langInView = useInView(langRef, { once: true, margin: '-50px' });

  return (
    <section id="skills" style={{ position: 'relative', zIndex: 1, padding: '100px 0' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(0,245,255,0.03) 0%, transparent 60%)', pointerEvents: 'none' }} />
      <div className="container" ref={ref}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: '60px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
            <FiZap style={{ color: '#00f5ff', fontSize: '1.8rem', filter: 'drop-shadow(0 0 10px #00f5ff)' }} />
            <h2 className="section-title" style={{ marginBottom: 0 }}>Technical <span>Arsenal</span></h2>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.1em' }}>
            &#47;&#47; 2 YEARS HANDS-ON · SEO · LOCAL SEO · PAID ADS · ANALYTICS · CANVA DESIGN
          </p>
        </motion.div>

        {/* All Skill Groups */}
        {skillGroups.map((group, i) => <SkillGroup key={group.id} group={group} index={i} />)}

        {/* Tool Cloud */}
        <motion.div ref={toolRef}
          initial={{ opacity: 0, y: 50 }}
          animate={toolInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '40px', padding: '36px', background: 'linear-gradient(135deg, rgba(0,0,0,0.5), rgba(255,255,255,0.01))', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, #00f5ff, #8b00ff, #00ff88, #ffa500, #ff006e)' }} />
          <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.7rem', color: 'rgba(0,245,255,0.7)', letterSpacing: '0.3em', marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FiSettings style={{ fontSize: '1rem' }} /> TOOLS &amp; PLATFORMS — FULL STACK
          </div>
          {toolSets.map((ts, ti) => (
            <div key={ti} style={{ marginBottom: '18px' }}>
              <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.6rem', color: ts.color, letterSpacing: '0.25em', marginBottom: '10px', opacity: 0.85 }}>{ts.label}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {ts.tools.map((tool, tii) => (
                  <ToolBadge key={tii} name={tool} color={ts.color} delay={0.04 * (ti * 5 + tii)} inView={toolInView} />
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Language Bars */}
        <motion.div ref={langRef}
          initial={{ opacity: 0, y: 50 }}
          animate={langInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          style={{ padding: '36px', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, #8b00ff, #00f5ff, transparent)' }} />
          <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1rem', fontWeight: 800, color: '#fff', letterSpacing: '0.15em', marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FiGlobe style={{ color: '#00f5ff' }} /> LINGUISTIC CAPABILITIES
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {languages.map((lang, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={langInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.95rem', fontWeight: 700, color: lang.color }}>{lang.lang}</div>
                  <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em' }}>{lang.level} — {lang.pct}%</div>
                </div>
                <div style={{ height: '4px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={langInView ? { width: `${lang.pct}%` } : {}}
                    transition={{ duration: 1, delay: 0.4 + i * 0.12, ease: 'easeOut' }}
                    style={{ height: '100%', background: `linear-gradient(90deg, ${lang.color}77, ${lang.color})`, borderRadius: '4px', boxShadow: `0 0 8px ${lang.color}66` }} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

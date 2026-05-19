import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const roles = [
  'Digital Marketing Executive',
  'SEO Analyst',
  'Meta Ads Specialist',
  'Content Strategy Expert',
  'Local SEO Specialist',
  'Technical SEO Expert',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (!deleting && charIndex <= current.length) {
      timeout = setTimeout(() => { setDisplayed(current.slice(0, charIndex)); setCharIndex(c => c + 1); }, 75);
    } else if (!deleting && charIndex > current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => { setCharIndex(c => c - 1); setDisplayed(current.slice(0, charIndex - 1)); }, 35);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex(r => (r + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, paddingTop: '70px' }}>
      {/* Animated ring decorations */}
      <div style={{ position: 'absolute', right: '8%', top: '20%', pointerEvents: 'none' }}>
        {[180, 230, 280].map((size, i) => (
          <motion.div key={i}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 25 + i * 10, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute', width: size, height: size,
              border: `1px solid rgba(0,245,255,${0.1 - i * 0.02})`,
              borderRadius: '50%',
              top: '50%', left: '50%',
              marginLeft: -size / 2, marginTop: -size / 2,
              borderTopColor: i === 0 ? 'rgba(0,245,255,0.45)' : undefined,
              borderRightColor: i === 1 ? 'rgba(139,0,255,0.45)' : undefined,
            }}
          />
        ))}
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', width: 180, height: 180, top: '50%', left: '50%', marginLeft: -90, marginTop: -90 }}>
          <div style={{ position: 'absolute', top: -3, left: '50%', marginLeft: -3, width: 6, height: 6, background: '#00f5ff', borderRadius: '50%', boxShadow: '0 0 10px #00f5ff, 0 0 20px #00f5ff' }} />
        </motion.div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '800px' }}>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.8rem', color: '#00f5ff', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ display: 'inline-block', width: '40px', height: '1px', background: '#00f5ff', boxShadow: '0 0 8px #00f5ff' }} />
            Hello, I'm
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', fontWeight: 900, lineHeight: 1, marginBottom: '16px', letterSpacing: '-0.02em' }}>
            <span style={{ display: 'block', background: 'linear-gradient(135deg, #ffffff 0%, #00f5ff 50%, #8b00ff 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', filter: 'drop-shadow(0 0 20px rgba(0,245,255,0.3))' }}>
              BASAMMA S
            </span>
          </motion.h1>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(0.9rem, 2.5vw, 1.4rem)', fontWeight: 600, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.85)', marginBottom: '30px', minHeight: '2.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#00f5ff' }}>&gt;</span>
            <span>{displayed}</span>
            <span style={{ display: 'inline-block', width: '3px', height: '1.2em', background: '#00f5ff', animation: 'blink 1s step-end infinite', boxShadow: '0 0 8px #00f5ff' }} />
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
            style={{ fontSize: '1.05rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.65)', maxWidth: '620px', marginBottom: '40px' }}>
            Results-driven <span style={{ color: '#00f5ff' }}>Digital Marketing Executive</span> with{' '}
            <span style={{ color: '#00f5ff' }}>2 years of experience</span> in
            <span style={{ color: '#8b00ff' }}> SEO</span>,{' '}
            <span style={{ color: '#00ff88' }}> Content Strategy</span>, and
            <span style={{ color: '#ff006e' }}> Paid Advertising</span>.
            Proven ability to increase organic traffic and optimize Meta ad campaigns for lead generation.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}>
            {[
              { icon: FiMail,    text: 'basammas158@gmail.com', color: '#00f5ff' },
              { icon: FiPhone,   text: '+91 9902933554',        color: '#8b00ff' },
              { icon: FiMapPin,  text: 'Bengaluru, Karnataka',  color: '#00ff88' },
            ].map(({ icon: Icon, text, color }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'Share Tech Mono, monospace', fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)' }}>
                <Icon style={{ color, fontSize: '0.9rem' }} />
                {text}
              </div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
            style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn-neon" style={{ textDecoration: 'none' }}>View Projects</a>
            <a href="#contact"
              style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '14px 32px', border: '1px solid rgba(255,255,255,0.15)', background: 'transparent', color: 'rgba(255,255,255,0.7)', cursor: 'none', textDecoration: 'none', clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)', transition: 'all 0.3s ease', display: 'inline-block' }}
              onMouseEnter={e => { e.target.style.borderColor = '#8b00ff'; e.target.style.color = '#b44aff'; }}
              onMouseLeave={e => { e.target.style.borderColor = 'rgba(255,255,255,0.15)'; e.target.style.color = 'rgba(255,255,255,0.7)'; }}>
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', zIndex: 2 }}>
        <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.3em', color: 'rgba(0,245,255,0.5)', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '1px', height: '40px', background: 'linear-gradient(180deg, rgba(0,245,255,0.6), transparent)' }} />
      </motion.div>
    </section>
  );
}

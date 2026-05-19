import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Home',       href: '#hero' },
  { label: 'About',      href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Education',  href: '#education' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: '0 40px', height: '70px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background:    scrolled ? 'rgba(5,5,8,0.92)' : 'transparent',
          borderBottom:  scrolled ? '1px solid rgba(0,245,255,0.1)' : 'none',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          transition: 'all 0.4s ease',
        }}>
        <motion.div whileHover={{ scale: 1.05 }} style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.2rem', fontWeight: 900, letterSpacing: '0.15em', cursor: 'none' }}>
          <span style={{ color: '#00f5ff' }}>B.</span>
          <span style={{ color: '#ffffff' }}>BASAMMA</span>
          <span style={{ display: 'block', fontSize: '0.5rem', letterSpacing: '0.4em', color: 'rgba(0,245,255,0.6)', marginTop: '-2px' }}>
            DIGITAL MARKETING EXECUTIVE
          </span>
        </motion.div>

        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="desktop-nav">
          {navItems.map((item, i) => (
            <motion.a key={item.href} href={item.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 + 0.3 }}
              style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', cursor: 'none', transition: 'color 0.3s ease' }}
              onMouseEnter={e => e.target.style.color = '#00f5ff'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.7)'}
            >{item.label}</motion.a>
          ))}
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="hamburger"
          style={{ background: 'none', border: 'none', cursor: 'none', display: 'none', flexDirection: 'column', gap: '5px', padding: '8px' }}>
          {[0,1,2].map(i => (
            <span key={i} style={{ display: 'block', width: '24px', height: '1px', background: '#00f5ff', transition: 'all 0.3s ease',
              transform: menuOpen ? (i === 0 ? 'rotate(45deg) translateY(6px)' : i === 1 ? 'scaleX(0)' : 'rotate(-45deg) translateY(-6px)') : 'none' }} />
          ))}
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            style={{ position: 'fixed', top: '70px', left: 0, right: 0, background: 'rgba(5,5,8,0.97)', zIndex: 999, padding: '20px 40px', borderBottom: '1px solid rgba(0,245,255,0.1)', backdropFilter: 'blur(20px)' }}>
            {navItems.map(item => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                style={{ display: 'block', fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: '1rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', padding: '12px 0', borderBottom: '1px solid rgba(0,245,255,0.07)', cursor: 'none' }}>
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger   { display: flex !important; }
        }
      `}</style>
    </>
  );
}

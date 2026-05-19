import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const contactItems = [
    { icon: FiMail, label: 'Email', value: 'basammas158@gmail.com', href: 'mailto:basammas158@gmail.com', color: '#00f5ff' },
    { icon: FiPhone, label: 'Phone', value: '+91 9902933554', href: 'tel:+919902933554', color: '#8b00ff' },
    { icon: FiMapPin, label: 'Location', value: 'Bengaluru, Karnataka, India', href: '#', color: '#00ff88' },
  ];

  return (
    <>
      <section id="contact" style={{ position: 'relative', zIndex: 1, padding: '100px 0' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(0,245,255,0.05) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container">
          <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: '70px' }}>
            <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.75rem', color: '#00f5ff', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '16px' }}>&#47;&#47; Get In Touch</div>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: '20px', background: 'linear-gradient(135deg, #ffffff, #00f5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Let's Work Together</h2>
            <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.5)', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
              Open to exciting opportunities in digital marketing, SEO, and brand growth. Let's connect and create something impactful.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', maxWidth: '900px', margin: '0 auto' }}>
            {contactItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.a key={i} href={item.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  whileHover={{ y: -6, borderColor: `${item.color}55` }}
                  style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '24px', background: `${item.color}06`, border: `1px solid ${item.color}22`, borderRadius: '12px', textDecoration: 'none', cursor: 'none', position: 'relative', overflow: 'hidden', transition: 'all 0.3s ease' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${item.color}, transparent)` }} />
                  <div style={{ width: '48px', height: '48px', background: `${item.color}15`, border: `1px solid ${item.color}33`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon style={{ color: item.color, fontSize: '1.2rem' }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', color: item.color, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '4px' }}>{item.label}</div>
                    <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>{item.value}</div>
                  </div>
                </motion.a>
              );
            })}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.6 }} style={{ textAlign: 'center', marginTop: '50px' }}>
            <a href="mailto:basammas158@gmail.com" className="btn-neon" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <FiSend style={{ fontSize: '0.85rem' }} /> Send Message
            </a>
          </motion.div>
        </div>
      </section>

      <footer style={{ position: 'relative', zIndex: 1, padding: '40px 0', borderTop: '1px solid rgba(0,245,255,0.08)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1rem', fontWeight: 900, letterSpacing: '0.15em' }}>
                <span style={{ color: '#00f5ff' }}>B.</span><span style={{ color: '#ffffff' }}>BASAMMA</span>
              </div>
              <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', marginTop: '4px' }}>Digital Marketing Specialist</div>
            </div>
            <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', textAlign: 'center' }}>
              © {new Date().getFullYear()} Basamma S · All Rights Reserved<br />
              <span style={{ color: 'rgba(0,245,255,0.3)' }}>Bengaluru, Karnataka · India</span>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              {[
                { href: 'mailto:basammas158@gmail.com', icon: FiMail, color: '#00f5ff' },
                { href: 'tel:+919902933554', icon: FiPhone, color: '#8b00ff' },
              ].map(({ href, icon: Icon, color }) => (
                <a key={href} href={href} style={{ width: '38px', height: '38px', border: `1px solid ${color}33`, background: `${color}08`, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'none', transition: 'all 0.3s ease', textDecoration: 'none' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.boxShadow = `0 0 15px ${color}33`; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = `${color}33`; e.currentTarget.style.boxShadow = 'none'; }}>
                  <Icon style={{ color, fontSize: '0.9rem' }} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

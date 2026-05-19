import { useEffect, useRef } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';

const StarCanvas = dynamic(() => import('../components/StarCanvas'), { ssr: false });

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import EducationAchievements from '../components/Achievements';
import Footer from '../components/Footer';

export default function Home() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    let mouseX = 0, mouseY = 0, follX = 0, follY = 0;
    let raf;

    const handleMouse = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // GPU-accelerated: use transform instead of left/top
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`;
      }
    };

    const animate = () => {
      follX += (mouseX - follX) * 0.1;
      follY += (mouseY - follY) * 0.1;
      if (followerRef.current) {
        followerRef.current.style.transform = `translate(calc(${follX}px - 50%), calc(${follY}px - 50%))`;
      }
      raf = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouse, { passive: true });
    animate();
    return () => {
      window.removeEventListener('mousemove', handleMouse);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <Head>
        <title>Basamma S | Digital Marketing Specialist</title>
        <meta name="description" content="Results-driven Digital Marketing Specialist with 2 years of experience in SEO, content strategy, and paid advertising." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📈</text></svg>" />
      </Head>

      <div className="cursor" ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />

      <div className="noise-overlay" />
      <div className="grid-overlay" />

      <StarCanvas />
      <Navbar />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <EducationAchievements />
        <Footer />
      </main>

      <style jsx global>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </>
  );
}

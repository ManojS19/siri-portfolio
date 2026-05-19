import { useEffect, useRef } from 'react';

export default function StarCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    let animationId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.6 + 0.1;
        this.dir = Math.random() > 0.5 ? 1 : -1;
        this.opSpeed = Math.random() * 0.004 + 0.001;
        const r = Math.random();
        if (r < 0.6) { this.r = 180; this.g = 220; this.b = 255; }
        else if (r < 0.85) { this.r = 0; this.g = 200; this.b = 255; }
        else { this.r = 130; this.g = 0; this.b = 255; }
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity += this.dir * this.opSpeed;
        if (this.opacity > 0.8) { this.opacity = 0.8; this.dir = -1; }
        if (this.opacity < 0.05) { this.opacity = 0.05; this.dir = 1; }
        if (this.x < -5) this.x = width + 5;
        if (this.x > width + 5) this.x = -5;
        if (this.y < -5) this.y = height + 5;
        if (this.y > height + 5) this.y = -5;
      }
    }

    class ShootingStar {
      constructor() { this.active = false; }
      activate() {
        this.active = true;
        this.x = Math.random() * width * 0.6;
        this.y = Math.random() * height * 0.3;
        this.len = Math.random() * 100 + 60;
        this.speed = Math.random() * 7 + 5;
        this.angle = Math.PI / 4 + (Math.random() - 0.5) * 0.3;
        this.life = 0;
        this.maxLife = 50 + Math.random() * 30;
      }
      update() {
        if (!this.active) return;
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.life++;
        if (this.life >= this.maxLife || this.x > width || this.y > height) this.active = false;
      }
      draw() {
        if (!this.active) return;
        const op = 1 - this.life / this.maxLife;
        const tx = this.x - Math.cos(this.angle) * this.len;
        const ty = this.y - Math.sin(this.angle) * this.len;
        const g = ctx.createLinearGradient(tx, ty, this.x, this.y);
        g.addColorStop(0, 'rgba(0,245,255,0)');
        g.addColorStop(1, 'rgba(255,255,255,' + op + ')');
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(this.x, this.y);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    const count = Math.min(100, Math.floor((width * height) / 12000));
    const particles = Array.from({ length: count }, () => new Particle());
    const shooters = [new ShootingStar(), new ShootingStar()];
    let shootTimer = 0;

    function buildNebula() {
      const off = document.createElement('canvas');
      off.width = width; off.height = height;
      const oc = off.getContext('2d');
      [[width * 0.15, height * 0.2, 220, '0,102,255'],
       [width * 0.82, height * 0.72, 260, '139,0,255'],
       [width * 0.5, height * 0.45, 180, '0,245,255']].forEach(function(n) {
        const gr = oc.createRadialGradient(n[0], n[1], 0, n[0], n[1], n[2]);
        gr.addColorStop(0, 'rgba(' + n[3] + ',0.05)');
        gr.addColorStop(1, 'rgba(' + n[3] + ',0)');
        oc.beginPath();
        oc.arc(n[0], n[1], n[2], 0, Math.PI * 2);
        oc.fillStyle = gr;
        oc.fill();
      });
      return off;
    }
    let nebulaCache = buildNebula();

    const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height));
    bgGrad.addColorStop(0, '#08081c');
    bgGrad.addColorStop(1, '#000000');

    function animate() {
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(nebulaCache, 0, 0);

      particles.forEach(function(p) {
        p.update();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + p.r + ',' + p.g + ',' + p.b + ',' + p.opacity + ')';
        ctx.fill();
      });

      shootTimer++;
      if (shootTimer > 150 && Math.random() < 0.025) {
        const ss = shooters.find(function(s) { return !s.active; });
        if (ss) ss.activate();
        if (shootTimer > 500) shootTimer = 0;
      }
      shooters.forEach(function(s) { s.update(); s.draw(); });
      animationId = requestAnimationFrame(animate);
    }

    animate();

    const onResize = function() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      nebulaCache = buildNebula();
    };
    window.addEventListener('resize', onResize);
    return function() {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}

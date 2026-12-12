import { useEffect, useRef } from 'react';

/**
 * Lightweight 60fps 2D Canvas overlay for the Priangan Hero Scenery:
 * 1. Shimmering Curug waterfall mist & sparkling water spray
 * 2. Soaring silhouetted mountain birds gliding across Gunung Salak sky
 * 3. Luminous white doves bursting upward out of the Gapura archway on open
 */
export default function PrianganLivingCanvas({ burstTrigger }) {
  const canvasRef = useRef(null);
  const dovesRef = useRef([]);

  // Trigger a graceful flock of white doves rising from the archway
  useEffect(() => {
    if (!burstTrigger) return;
    const flock = [];
    for (let i = 0; i < 16; i += 1) {
      flock.push({
        x: 0.44 + (Math.random() - 0.5) * 0.18,
        y: 0.72 + Math.random() * 0.14,
        vx: (Math.random() - 0.5) * 0.0018,
        vy: -(0.0022 + Math.random() * 0.0024),
        size: 7 + Math.random() * 6,
        phase: Math.random() * Math.PI * 2,
        flapSpeed: 6.5 + Math.random() * 3.5,
        life: 0,
        maxLife: 190 + Math.random() * 90,
      });
    }
    dovesRef.current = flock;
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = canvas.clientWidth || 390;
    let height = canvas.clientHeight || 820;

    const resize = () => {
      width = canvas.clientWidth || 390;
      height = canvas.clientHeight || 820;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Distant soaring birds across Gunung Salak sky
    const skyBirds = Array.from({ length: 6 }, (_, i) => ({
      x: (i / 6) * 1.15 - 0.1,
      y: 0.09 + (i % 3) * 0.065 + Math.random() * 0.04,
      speed: 0.00045 + Math.random() * 0.0004,
      size: 3.6 + (i % 3) * 1.4,
      phase: Math.random() * Math.PI * 2,
    }));

    // Cascading Curug waterfall droplets & sunlit mist
    const mistDrops = Array.from({ length: 34 }, () => ({
      x: 0.42 + Math.random() * 0.17,
      y: 0.52 + Math.random() * 0.28,
      vy: 0.0015 + Math.random() * 0.0022,
      radius: 1.1 + Math.random() * 2.1,
      alpha: 0.18 + Math.random() * 0.35,
    }));

    // Floating sunlit golden-ivory motes
    const motes = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vy: -(0.0003 + Math.random() * 0.0005),
      vx: (Math.random() - 0.5) * 0.00025,
      r: 1.2 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = null;
    let frame = 0;

    const drawBird = (x, y, size, wingAngle, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = Math.max(1.2, size * 0.22);
      ctx.lineCap = 'round';
      ctx.beginPath();
      // Left wing arc
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-size * 0.55, -size * wingAngle, -size, -size * wingAngle * 0.35);
      // Right wing arc
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(size * 0.55, -size * wingAngle, size, -size * wingAngle * 0.35);
      ctx.stroke();
      ctx.restore();
    };

    const drawDove = (d, t) => {
      const progress = d.life / d.maxLife;
      const fadeIn = Math.min(1, d.life / 22);
      const fadeOut = Math.max(0, 1 - Math.max(0, (progress - 0.65) / 0.35));
      const alpha = fadeIn * fadeOut * 0.92;
      if (alpha <= 0.01) return;

      const wing = Math.sin(t * d.flapSpeed + d.phase);
      const px = d.x * width;
      const py = d.y * height;
      const s = d.size;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(Math.sin(t * 2 + d.phase) * 0.12);
      ctx.fillStyle = `rgba(255, 253, 247, ${alpha})`;
      ctx.shadowColor = 'rgba(255, 255, 255, 0.65)';
      ctx.shadowBlur = 6;

      // Stylized painterly white dove silhouette
      ctx.beginPath();
      ctx.moveTo(0, s * 0.15);
      // Left wing
      ctx.quadraticCurveTo(-s * 0.65, -s * (0.55 + wing * 0.45), -s * 1.15, -s * (0.15 + wing * 0.35));
      ctx.quadraticCurveTo(-s * 0.45, s * 0.15, 0, s * 0.42);
      // Right wing
      ctx.quadraticCurveTo(s * 0.45, s * 0.15, s * 1.15, -s * (0.15 + wing * 0.35));
      ctx.quadraticCurveTo(s * 0.65, -s * (0.55 + wing * 0.45), 0, s * 0.15);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      frame += 1;
      const t = frame * 0.016;
      ctx.clearRect(0, 0, width, height);

      // 1. Waterfall cascade mist shimmer
      for (let i = 0; i < mistDrops.length; i += 1) {
        const m = mistDrops[i];
        m.y += m.vy;
        if (m.y > 0.82) {
          m.y = 0.50 + Math.random() * 0.05;
          m.x = 0.42 + Math.random() * 0.17;
        }
        const mx = m.x * width;
        const my = m.y * height;
        ctx.fillStyle = `rgba(255, 255, 255, ${m.alpha})`;
        ctx.beginPath();
        ctx.ellipse(mx, my, m.radius * 0.75, m.radius * 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Soft sunlit mist puff at waterfall base
      const mistPulse = 0.18 + Math.sin(t * 1.4) * 0.06;
      const mistGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.74,
        8,
        width * 0.5,
        height * 0.74,
        width * 0.25
      );
      mistGrad.addColorStop(0, `rgba(255, 253, 248, ${mistPulse})`);
      mistGrad.addColorStop(1, 'rgba(255, 253, 248, 0)');
      ctx.fillStyle = mistGrad;
      ctx.fillRect(width * 0.2, height * 0.55, width * 0.6, height * 0.32);

      // 3. Distant soaring mountain birds
      for (let i = 0; i < skyBirds.length; i += 1) {
        const b = skyBirds[i];
        b.x += b.speed;
        b.y += Math.sin(t * 1.2 + b.phase) * 0.00012;
        if (b.x > 1.12) {
          b.x = -0.12;
          b.y = 0.08 + Math.random() * 0.18;
        }
        const wing = 0.45 + Math.sin(t * 5.2 + b.phase) * 0.38;
        drawBird(b.x * width, b.y * height, b.size, wing, '#2A434C', 0.68);
      }

      // 4. Floating sunlit motes
      for (let i = 0; i < motes.length; i += 1) {
        const p = motes[i];
        p.y += p.vy;
        p.x += p.vx;
        if (p.y < -0.02) p.y = 1.02;
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;
        const pulse = 0.3 + Math.sin(t * 2 + p.phase) * 0.22;
        ctx.fillStyle = `rgba(232, 206, 145, ${pulse})`;
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Animated white doves fluttering out from the archway
      if (dovesRef.current.length > 0) {
        for (let i = dovesRef.current.length - 1; i >= 0; i -= 1) {
          const d = dovesRef.current[i];
          d.life += 1;
          d.x += d.vx + Math.sin(t * 2.6 + d.phase) * 0.0005;
          d.y += d.vy;
          drawDove(d, t);
          if (d.life >= d.maxLife || d.y < -0.1) {
            dovesRef.current.splice(i, 1);
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[14] h-full w-full"
    />
  );
}

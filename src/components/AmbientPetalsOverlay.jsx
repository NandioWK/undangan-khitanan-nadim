import { useEffect, useRef } from 'react';

/**
 * Persistent 60fps Ambient Living Canvas across the entire mobile invitation:
 * - Soft pastel rose & white melati petals tumbling and drifting organically
 * - 3 golden Priangan butterflies with animated flapping wings
 * - Subtle sunlit gold sparkles twinkling gently
 * - Responds to scroll velocity so swiping swirls the petals naturally!
 */
export default function AmbientPetalsOverlay() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = canvas.clientWidth || Math.min(window.innerWidth, 430);
    let height = canvas.clientHeight || window.innerHeight;

    const resize = () => {
      width = canvas.clientWidth || Math.min(window.innerWidth, 430);
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Track scroll velocity to swirl petals smoothly when user swipes
    let lastScrollY = window.scrollY || 0;
    let scrollBoost = 0;
    const onScroll = () => {
      const currentY = window.scrollY || 0;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollBoost = Math.max(-6, Math.min(6, scrollBoost + delta * 0.045));
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const PETAL_COLORS = [
      'rgba(244, 196, 186, 0.72)', // Soft blush peach rose
      'rgba(255, 249, 238, 0.78)', // White Sundanese melati
      'rgba(235, 184, 174, 0.65)', // Vintage rose petal
      'rgba(222, 192, 120, 0.52)', // Antique gold leaf fleck
    ];

    // 18 lightweight falling watercolor petals
    const petals = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4.5 + Math.random() * 5.2,
      vy: 0.35 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.35,
      swayAmp: 0.5 + Math.random() * 0.9,
      swayFreq: 0.015 + Math.random() * 0.02,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.032,
      flipPhase: Math.random() * Math.PI * 2,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    }));

    // 3 delicate fluttering golden Priangan butterflies
    const butterflies = Array.from({ length: 3 }, (_, i) => ({
      x: (0.18 + i * 0.32) * width,
      y: (0.2 + i * 0.28) * height,
      vx: (i % 2 === 0 ? 1 : -1) * (0.45 + Math.random() * 0.35),
      vy: -0.18 + Math.random() * 0.36,
      size: 6.5 + i * 1.1,
      flapPhase: Math.random() * Math.PI * 2,
      flapSpeed: 0.24 + Math.random() * 0.08,
      turnPhase: Math.random() * Math.PI * 2,
    }));

    // 16 twinkling sunlit gold dust sparkles
    const sparkles = Array.from({ length: 16 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.1,
      phase: Math.random() * Math.PI * 2,
      speed: 0.028 + Math.random() * 0.03,
      vy: -(0.12 + Math.random() * 0.22),
    }));

    const drawPetal = (p, frame) => {
      const flipScale = 0.45 + Math.abs(Math.cos(frame * 0.03 + p.flipPhase)) * 0.55;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, flipScale);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(
        p.size * 0.85,
        -p.size * 0.55,
        p.size * 0.75,
        p.size * 0.7,
        0,
        p.size
      );
      ctx.bezierCurveTo(
        -p.size * 0.75,
        p.size * 0.7,
        -p.size * 0.85,
        -p.size * 0.55,
        0,
        -p.size
      );
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawButterfly = (b, frame) => {
      const wingSpan = 0.28 + Math.abs(Math.sin(frame * b.flapSpeed + b.flapPhase)) * 0.82;
      const angle = Math.atan2(b.vy, b.vx);
      const s = b.size;

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(angle + Math.PI * 0.5);

      // Soft warm golden wings
      ctx.fillStyle = 'rgba(222, 186, 102, 0.76)';
      ctx.strokeStyle = 'rgba(155, 115, 42, 0.45)';
      ctx.lineWidth = 0.6;

      // Left upper & lower wing
      ctx.beginPath();
      ctx.ellipse(-s * 0.55 * wingSpan, -s * 0.2, s * 0.62 * wingSpan, s * 0.42, -0.35, 0, Math.PI * 2);
      ctx.ellipse(-s * 0.42 * wingSpan, s * 0.35, s * 0.42 * wingSpan, s * 0.3, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Right upper & lower wing
      ctx.beginPath();
      ctx.ellipse(s * 0.55 * wingSpan, -s * 0.2, s * 0.62 * wingSpan, s * 0.42, 0.35, 0, Math.PI * 2);
      ctx.ellipse(s * 0.42 * wingSpan, s * 0.35, s * 0.42 * wingSpan, s * 0.3, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Tiny body
      ctx.fillStyle = 'rgba(55, 91, 103, 0.85)';
      ctx.beginPath();
      ctx.ellipse(0, 0.5, 1.0, s * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawSparkle = (sp, frame) => {
      const alpha = 0.12 + Math.abs(Math.sin(frame * sp.speed + sp.phase)) * 0.58;
      const s = sp.r * 2.4;
      ctx.save();
      ctx.translate(sp.x, sp.y);
      ctx.fillStyle = `rgba(236, 206, 130, ${alpha})`;
      ctx.beginPath();
      // 4-point star glimmer
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(0, 0, s, 0);
      ctx.quadraticCurveTo(0, 0, 0, s);
      ctx.quadraticCurveTo(0, 0, -s, 0);
      ctx.quadraticCurveTo(0, 0, 0, -s);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let rafId = null;
    let frame = 0;

    const render = () => {
      frame += 1;
      scrollBoost *= 0.92;
      ctx.clearRect(0, 0, width, height);

      // Update & draw petals
      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.x += p.vx + Math.sin(frame * p.swayFreq + i) * p.swayAmp + scrollBoost * 0.14;
        p.y += p.vy - scrollBoost * 0.42;
        p.rot += p.rotSpeed + scrollBoost * 0.008;

        if (p.y > height + 18) {
          p.y = -16;
          p.x = Math.random() * width;
        } else if (p.y < -22) {
          p.y = height + 14;
          p.x = Math.random() * width;
        }
        if (p.x > width + 18) p.x = -14;
        if (p.x < -18) p.x = width + 14;

        drawPetal(p, frame);
      }

      // Update & draw golden butterflies
      for (let i = 0; i < butterflies.length; i += 1) {
        const b = butterflies[i];
        b.vy += Math.sin(frame * 0.025 + b.turnPhase) * 0.018;
        b.vy = Math.max(-0.75, Math.min(0.75, b.vy));
        b.x += b.vx;
        b.y += b.vy - scrollBoost * 0.22;

        if (b.x > width + 24) b.x = -20;
        if (b.x < -24) b.x = width + 20;
        if (b.y > height + 24) b.y = -18;
        if (b.y < -24) b.y = height + 18;

        drawButterfly(b, frame);
      }

      // Update & draw 4-point gold sparkles
      for (let i = 0; i < sparkles.length; i += 1) {
        const sp = sparkles[i];
        sp.y += sp.vy - scrollBoost * 0.18;
        if (sp.y < -10) {
          sp.y = height + 10;
          sp.x = Math.random() * width;
        } else if (sp.y > height + 12) {
          sp.y = -8;
        }
        drawSparkle(sp, frame);
      }

      rafId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-1/2 z-[25] h-[100dvh] w-full max-w-[430px] -translate-x-1/2"
    />
  );
}

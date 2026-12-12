import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

/**
 * Interactive 3D Touch/Pointer Tilt Card using gsap.quickTo() (60fps GPU transforms)
 * Gives portraits & cards tactile weightless Antigravity depth on smartphones.
 */
export default function TiltCard3D({ children, className = '', maxTilt = 10, floatIdle = false }) {
  const cardRef = useRef(null);
  const sheenRef = useRef(null);
  const rxTo = useRef(null);
  const ryTo = useRef(null);
  const sheenTo = useRef(null);

  useGSAP(
    () => {
      if (!cardRef.current) return;
      rxTo.current = gsap.quickTo(cardRef.current, 'rotateX', {
        duration: 0.35,
        ease: 'power3.out',
      });
      ryTo.current = gsap.quickTo(cardRef.current, 'rotateY', {
        duration: 0.35,
        ease: 'power3.out',
      });
      if (sheenRef.current) {
        sheenTo.current = gsap.quickTo(sheenRef.current, 'opacity', {
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    },
    { scope: cardRef }
  );

  const handleMove = (clientX, clientY) => {
    const el = cardRef.current;
    if (!el || !rxTo.current || !ryTo.current) return;
    const rect = el.getBoundingClientRect();
    const nx = (clientX - rect.left) / rect.width - 0.5;
    const ny = (clientY - rect.top) / rect.height - 0.5;
    rxTo.current(-ny * maxTilt * 2);
    ryTo.current(nx * maxTilt * 2);
    if (sheenTo.current) sheenTo.current(0.32);
  };

  const handleReset = () => {
    if (rxTo.current) rxTo.current(0);
    if (ryTo.current) ryTo.current(0);
    if (sheenTo.current) sheenTo.current(0);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={(e) => handleMove(e.clientX, e.clientY)}
      onPointerLeave={handleReset}
      onTouchMove={(e) => {
        if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={handleReset}
      className={`preserve-3d relative ${floatIdle ? 'animate-levitate' : ''} ${className}`}
      style={{ transformPerspective: 900 }}
    >
      {children}
      {/* Specular glossy glass highlight on tilt */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 58%)',
        }}
      />
    </div>
  );
}

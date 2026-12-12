import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronDown, Sparkles } from 'lucide-react';
import PrianganLivingCanvas from './PrianganLivingCanvas';
import TiltCard3D from './TiltCard3D';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Multi-Layer 3D Priangan Watercolor Cover + Cinematic Dolly-Out Opening Sequence
 * - Interactive 3D touch-tilt portrait & shimmering/pulsing CTA on Cover
 * - 7-layer continuous additive overlapping camera pull-back
 * - Tap anywhere on the revealed garden archway to release a fresh flock of white doves!
 * - Continuous idle breathing on peacocks, florals, medallion, and scrubbed 3D scroll parallax
 */
export default function CinematicOpeningHero({
  recipientName,
  isOpen,
  onStartAudio,
  onUnlockScroll,
  onSaveTheDate,
}) {
  const heroRef = useRef(null);
  const [phase, setPhase] = useState('cover'); // 'cover' | 'animating' | 'revealed'
  const [doveBurstCount, setDoveBurstCount] = useState(0);

  // Subtle living entrance on cover elements (never hides CTA button)
  const { contextSafe } = useGSAP(
    () => {
      if (!isOpen) {
        gsap.fromTo(
          '.cover-photo',
          { scale: 0.92, y: 16, rotateX: 12 },
          {
            scale: 1,
            y: 0,
            rotateX: 0,
            duration: 0.9,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
          }
        );
      }
    },
    { scope: heroRef }
  );

  // Vivid scrubbed 3D parallax across all 7 scenery layers when user scrolls down
  useGSAP(
    () => {
      if (!isOpen) return;

      gsap.to('.scene-mountain', {
        yPercent: 22,
        scale: 1.14,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.to('.scene-gapura', {
        yPercent: 12,
        scale: 1.1,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.to('.scene-tree-left', {
        xPercent: -22,
        yPercent: -8,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.to('.scene-tree-right', {
        xPercent: 22,
        yPercent: -8,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.to('.scene-peacock-left', {
        xPercent: -18,
        yPercent: 10,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.to('.scene-peacock-right', {
        xPercent: 18,
        yPercent: 10,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.to('.scene-fountain', {
        yPercent: 14,
        scale: 1.06,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.to('.scene-medallion-wrap', {
        yPercent: -16,
        scale: 0.92,
        rotateX: -10,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    },
    { scope: heroRef, dependencies: [isOpen] }
  );

  const handleOpenInvitation = contextSafe(() => {
    if (phase !== 'cover') return;
    setPhase('animating');
    onStartAudio();

    const tl = gsap.timeline({
      defaults: { force3D: true },
      onComplete: () => {
        setPhase('revealed');
        onUnlockScroll();
      },
    });

    tl.to('.cover-overlay', {
      opacity: 0,
      scale: 1.07,
      duration: 0.55,
      ease: 'power2.inOut',
      onComplete: () => {
        gsap.set('.cover-overlay', { display: 'none' });
      },
    })
      .fromTo(
        '.scene-mountain',
        { scale: 1.82, yPercent: 20, opacity: 0.85 },
        { scale: 1.0, yPercent: 0, opacity: 1, duration: 2.8, ease: 'power2.out' },
        0.12
      )
      .fromTo(
        '.scene-tree-left',
        { scale: 2.1, xPercent: -44, yPercent: -12, opacity: 0 },
        { scale: 1.0, xPercent: 0, yPercent: 0, opacity: 0.96, duration: 2.4, ease: 'power3.out' },
        0.26
      )
      .fromTo(
        '.scene-tree-right',
        { scale: 2.1, xPercent: 44, yPercent: -12, opacity: 0 },
        { scale: 1.0, xPercent: 0, yPercent: 0, opacity: 0.96, duration: 2.4, ease: 'power3.out' },
        0.26
      )
      .fromTo(
        '.scene-gapura',
        { scale: 2.6, yPercent: -28, opacity: 0 },
        { scale: 1.0, yPercent: 0, opacity: 1, duration: 2.35, ease: 'power3.out' },
        0.58
      )
      // First flock of luminous white doves soaring out of the Curug waterfall arch!
      .add(() => {
        setDoveBurstCount((c) => c + 1);
      }, 1.4)
      .fromTo(
        '.scene-fountain',
        { yPercent: 76, scale: 0.78, opacity: 0 },
        { yPercent: 0, scale: 1, opacity: 1, duration: 1.3, ease: 'power3.out' },
        1.6
      )
      .fromTo(
        '.scene-floral-left',
        { xPercent: -42, yPercent: 24, scale: 0.74, opacity: 0 },
        { xPercent: 0, yPercent: 0, scale: 1, opacity: 1, duration: 1.3, ease: 'power3.out' },
        1.8
      )
      .fromTo(
        '.scene-floral-right',
        { xPercent: 42, yPercent: 24, scale: 0.74, opacity: 0 },
        { xPercent: 0, yPercent: 0, scale: 1, opacity: 1, duration: 1.3, ease: 'power3.out' },
        1.8
      )
      .fromTo(
        '.scene-peacock-left',
        { xPercent: -58, yPercent: 20, scale: 0.84, opacity: 0 },
        { xPercent: 0, yPercent: 0, scale: 1, opacity: 1, duration: 1.35, ease: 'power3.out' },
        2.1
      )
      .fromTo(
        '.scene-peacock-right',
        { xPercent: 58, yPercent: 20, scale: 0.84, opacity: 0 },
        { xPercent: 0, yPercent: 0, scale: 1, opacity: 1, duration: 1.35, ease: 'power3.out' },
        2.1
      )
      .fromTo(
        '.scene-medallion-wrap',
        { scale: 0.7, y: 22, rotateX: 16, opacity: 0 },
        { scale: 1, y: 0, rotateX: 0, opacity: 1, duration: 1.1, ease: 'power3.out' },
        3.0
      )
      .fromTo(
        '.gold-arch-stroke',
        { strokeDashoffset: 1000 },
        { strokeDashoffset: 0, duration: 1.35, ease: 'power2.inOut', stagger: 0.14 },
        3.2
      )
      // Celebratory second dove flurry as the gold medallion seals!
      .add(() => {
        setDoveBurstCount((c) => c + 1);
      }, 3.85)
      .fromTo(
        '.medallion-text',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out' },
        3.7
      );
  });

  const handleGardenTap = () => {
    if (phase === 'revealed') {
      setDoveBurstCount((c) => c + 1);
    }
  };

  return (
    <section
      ref={heroRef}
      onClick={handleGardenTap}
      className="stage-3d relative h-[100dvh] min-h-[700px] w-full overflow-hidden bg-[#F6F3EC]"
    >
      {/* Layer 1: Misty Gunung Salak & Curug Waterfall Backdrop */}
      <div className="scene-mountain gpu-layer pointer-events-none absolute inset-0 z-[1] origin-center">
        <img
          src="/art/backdrop-gunung-salak.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(246,243,236,0.52) 0%, rgba(246,243,236,0.14) 38%, rgba(246,243,236,0.06) 76%, rgba(55,91,103,0.22) 100%)',
          }}
        />
      </div>

      {/* Layer 2: Tropical Sundanese Bamboo & Palm Trees (Left & Mirrored Right) */}
      <div className="scene-tree-left gpu-layer pointer-events-none absolute top-0 -left-5 z-[4] h-[78%] w-[52%] origin-left opacity-0">
        <img
          src="/art/foliage-left.png"
          alt=""
          className="animate-sway h-full w-full object-contain object-left-top"
        />
      </div>
      <div className="scene-tree-right gpu-layer pointer-events-none absolute top-0 -right-5 z-[4] h-[78%] w-[52%] origin-right opacity-0">
        <div className="h-full w-full -scale-x-100">
          <img
            src="/art/foliage-left.png"
            alt=""
            className="animate-sway h-full w-full object-contain object-left-top"
          />
        </div>
      </div>

      {/* Layer 3: Grand Carved Sundanese Gapura Archway */}
      <div className="scene-gapura gpu-layer pointer-events-none absolute inset-x-0 bottom-[13%] z-[8] flex justify-center opacity-0">
        <img
          src="/art/gapura-priangan.png"
          alt=""
          className="w-[88%] max-w-[365px] object-contain drop-shadow-[0_14px_24px_rgba(38,62,70,0.22)]"
        />
      </div>

      {/* Layer 3.5: Living 60fps Canvas (Waterfall Mist, Sky Birds & Bursting White Doves) */}
      <PrianganLivingCanvas burstTrigger={doveBurstCount} />

      {/* Layer 4: Luminous Ivory Scalloped Arch Medallion + Double Gold Draw Stroke */}
      <div className="scene-medallion-wrap gpu-layer preserve-3d pointer-events-none absolute inset-x-0 top-[8.5%] z-[16] flex justify-center px-4 opacity-0">
        <div
          className={`pointer-events-auto relative flex w-full max-w-[344px] flex-col items-center px-7 pt-13 pb-14 text-center ${
            phase === 'revealed' ? 'animate-levitate' : ''
          }`}
        >
          <svg
            viewBox="0 0 340 470"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_16px_38px_rgba(38,62,70,0.16)]"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="medallionFill" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FAF7F0" stopOpacity="0.93" />
                <stop offset="68%" stopColor="#F5F1E7" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#F5F1E7" stopOpacity="0.62" />
              </linearGradient>
              <linearGradient id="goldBorderStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D7B365" />
                <stop offset="50%" stopColor="#B88A36" />
                <stop offset="100%" stopColor="#DEC078" />
              </linearGradient>
            </defs>
            <path
              d="M170 12 C202 12 222 30 232 48 C272 52 304 78 308 118 C322 134 326 154 326 184 V456 H14 V184 C14 154 18 134 32 118 C36 78 68 52 108 48 C118 30 138 12 170 12 Z"
              fill="url(#medallionFill)"
            />
            <path
              className="gold-arch-stroke"
              pathLength="1000"
              d="M170 12 C202 12 222 30 232 48 C272 52 304 78 308 118 C322 134 326 154 326 184 V456 H14 V184 C14 154 18 134 32 118 C36 78 68 52 108 48 C118 30 138 12 170 12 Z"
              stroke="url(#goldBorderStroke)"
              strokeWidth="2.2"
              strokeDasharray="1000"
              strokeDashoffset="1000"
            />
            <path
              className="gold-arch-stroke"
              pathLength="1000"
              d="M170 22 C198 22 215 37 224 55 C261 59 291 83 295 120 C308 135 314 153 314 182 V446 H26 V182 C26 153 32 135 45 120 C49 83 79 59 116 55 C125 37 142 22 170 22 Z"
              stroke="url(#goldBorderStroke)"
              strokeWidth="1.2"
              strokeOpacity="0.82"
              strokeDasharray="1000"
              strokeDashoffset="1000"
            />
          </svg>

          {/* Twinkling Gold Corner Sparkles */}
          <Sparkles
            aria-hidden="true"
            className="animate-sparkle pointer-events-none absolute top-7 right-11 z-10 h-3.5 w-3.5 text-[#C29642]"
          />
          <Sparkles
            aria-hidden="true"
            className="animate-sparkle-slow pointer-events-none absolute bottom-16 left-9 z-10 h-3 w-3 text-[#C29642]"
          />

          <p className="medallion-text relative z-10 text-[10.5px] font-semibold tracking-[0.26em] text-[#557078] opacity-0">
            WALIMATUL KHITAN
          </p>

          <h1 className="medallion-text font-script relative z-10 mt-4 text-[2.85rem] leading-[1.08] font-normal text-[#2B4954] opacity-0">
            Nadim Athar
            <span className="block text-[2.55rem]">Muammar</span>
          </h1>

          <p className="medallion-text font-editorial relative z-10 mt-3.5 text-lg font-semibold tracking-[0.22em] text-[#4E6B74] opacity-0">
            28 . 12 . 2026
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSaveTheDate();
            }}
            className="medallion-text btn-tactile btn-shimmer relative z-10 mt-4 rounded-full bg-[#4B707D] px-6 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#FAF8F2] shadow-[0_8px_20px_rgba(45,75,86,0.28)] opacity-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#375B67]"
          >
            SAVE THE DATE
          </button>

          {phase === 'revealed' && (
            <div className="animate-float-gentle relative z-10 mt-3 flex items-center gap-1 text-[10px] font-medium tracking-wider text-[#557078]/85">
              <span>Gulir ke bawah</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </div>
          )}
        </div>
      </div>

      {/* Layer 5: Blooming Botanical Roses & Melati Corners */}
      <div className="scene-floral-left gpu-layer pointer-events-none absolute -bottom-3 -left-6 z-[18] w-[54%] opacity-0">
        <img
          src="/art/floral-corner.png"
          alt=""
          className="animate-sway w-full object-contain drop-shadow-[0_6px_14px_rgba(30,52,60,0.16)]"
        />
      </div>
      <div className="scene-floral-right gpu-layer pointer-events-none absolute -right-6 -bottom-3 z-[18] w-[54%] opacity-0">
        <img
          src="/art/floral-corner.png"
          alt=""
          className="animate-sway-right w-full object-contain drop-shadow-[0_6px_14px_rgba(30,52,60,0.16)]"
        />
      </div>

      {/* Layer 6: Sundanese Fountain & Two Perched Songbirds */}
      <div className="scene-fountain gpu-layer pointer-events-none absolute inset-x-0 -bottom-2 z-[20] flex justify-center opacity-0">
        <img
          src="/art/fountain-birds.png"
          alt=""
          className="w-[44%] max-w-[178px] object-contain drop-shadow-[0_10px_20px_rgba(30,52,60,0.24)]"
        />
      </div>

      {/* Layer 7: Symmetrical Twin Sundanese Peacocks with gentle living breath */}
      <div className="scene-peacock-left gpu-layer pointer-events-none absolute -bottom-2 -left-4 z-[22] w-[42%] opacity-0">
        <img
          src="/art/merak-sunda.png"
          alt=""
          className="animate-peacock w-full object-contain drop-shadow-[0_8px_18px_rgba(24,48,54,0.26)]"
        />
      </div>
      <div className="scene-peacock-right gpu-layer pointer-events-none absolute -right-4 -bottom-2 z-[22] w-[42%] opacity-0">
        <img
          src="/art/merak-sunda.png"
          alt=""
          className="animate-peacock-right w-full object-contain drop-shadow-[0_8px_18px_rgba(24,48,54,0.26)]"
        />
      </div>

      {/* =================================================================
          INITIAL LOCKED COVER OVERLAY (00:00 — Luminous Watercolor Cover)
      ================================================================== */}
      <div
        role="dialog"
        aria-modal={phase === 'cover'}
        aria-label="Sampul Undangan Walimatul Khitan Nadim Athar Muammar"
        onClick={(e) => e.stopPropagation()}
        className="cover-overlay gpu-layer absolute inset-0 z-[30] flex flex-col items-center justify-center overflow-hidden bg-[#F6F3EC]"
      >
        <img
          src="/art/backdrop-gunung-salak.jpg"
          alt=""
          className="animate-mist-drift pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 88% 72% at 50% 42%, rgba(246,243,236,0.88) 0%, rgba(246,243,236,0.62) 65%, rgba(246,243,236,0.35) 100%)',
          }}
        />

        <img
          src="/art/floral-corner.png"
          alt=""
          className="animate-sway pointer-events-none absolute -bottom-4 -left-7 w-[56%] opacity-95"
        />
        <img
          src="/art/foliage-left.png"
          alt=""
          className="animate-sway pointer-events-none absolute -top-4 -left-8 w-[42%] opacity-42"
          style={{
            maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
          }}
        />
        <img
          src="/art/pendopo-sunda.png"
          alt=""
          className="pointer-events-none absolute right-[-28px] bottom-[8%] w-[52%] opacity-85"
        />
        <img
          src="/art/merak-sunda.png"
          alt=""
          className="animate-peacock-right pointer-events-none absolute -right-5 -bottom-3 w-[46%] opacity-95 drop-shadow-[0_6px_16px_rgba(30,52,60,0.18)]"
        />

        <div className="relative z-20 flex w-full flex-col items-center px-7 pb-12 text-center">
          <p className="cover-text font-editorial text-lg tracking-wide text-[#4D6870]">
            Walimatul Khitan
          </p>

          {/* Interactive 3D Touch-Tilt & Levitating Portrait on Cover */}
          <div className="cover-photo stage-3d relative my-5 w-[186px]">
            <Sparkles
              aria-hidden="true"
              className="animate-sparkle pointer-events-none absolute -top-2.5 -right-2.5 z-20 h-4 w-4 text-[#C29642]"
            />
            <Sparkles
              aria-hidden="true"
              className="animate-sparkle-slow pointer-events-none absolute -bottom-2 -left-2.5 z-20 h-3.5 w-3.5 text-[#C29642]"
            />
            <TiltCard3D floatIdle maxTilt={9} className="portrait-matte w-full">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#E8E4DA]">
                <img
                  src="/images/nadim-hero.jpg"
                  alt="Nadim Athar Muammar"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </TiltCard3D>
          </div>

          <h2 className="cover-text font-editorial text-[2.05rem] leading-tight font-semibold text-[#2B4954]">
            Nadim Athar Muammar
          </h2>

          <p className="cover-text mt-3 text-[10.5px] font-semibold tracking-[0.22em] text-[#5C747C]">
            KEPADA YTH.
          </p>

          <p className="cover-text mt-1 max-w-[260px] text-[15px] font-semibold text-[#2B4954]">
            {recipientName}
          </p>

          {/* Shimmering CTA with Gentle Pulse Halo */}
          <div className="relative z-30 mt-5 inline-flex items-center justify-center">
            <span
              aria-hidden="true"
              className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-[#4B707D]/60"
            />
            <button
              type="button"
              data-testid="open-invitation-btn"
              onClick={handleOpenInvitation}
              className="btn-tactile btn-shimmer relative z-10 cursor-pointer rounded-full bg-[#4B707D] px-8 py-3 text-[12px] font-semibold tracking-[0.18em] text-[#FAF8F2] shadow-[0_10px_26px_rgba(45,75,86,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#375B67]"
            >
              BUKA UNDANGAN
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles } from 'lucide-react';
import TiltCard3D from './TiltCard3D';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ChildProfile({ isOpen }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (!isOpen) return;

      gsap.fromTo(
        '.profile-reveal',
        { y: 42, rotateX: 12, opacity: 0 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.88,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: '.profile-header',
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Scrubbed 3D depth rise & swing on Nadim's framed portrait
      gsap.fromTo(
        '.profile-portrait-3d',
        { rotateX: 24, rotateY: -8, y: 60, scale: 0.82, opacity: 0.12 },
        {
          rotateX: 0,
          rotateY: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: '.profile-portrait-3d',
            start: 'top 95%',
            end: 'top 46%',
            scrub: 0.55,
          },
        }
      );

      // Calligraphic left-to-right ink sweep on Nadim's script name
      gsap.fromTo(
        '.profile-script-ink',
        { clipPath: 'inset(0 100% 0 0)', y: 16, opacity: 0.2 },
        {
          clipPath: 'inset(0 0% 0 0)',
          y: 0,
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: '.profile-name-group',
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.profile-divider',
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.profile-name-group',
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.profile-name-reveal',
        { y: 34, scale: 0.92, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          stagger: 0.1,
          duration: 0.82,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: '.profile-name-group',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Scrubbed parallax on side botanicals
      gsap.fromTo(
        '.profile-flora-left',
        { xPercent: -28, y: 28, rotate: -7 },
        {
          xPercent: 6,
          y: -40,
          rotate: 5,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        '.profile-flora-right',
        { xPercent: 28, y: 34 },
        {
          xPercent: -6,
          y: -36,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.55,
          },
        }
      );

      // Twin Sundanese Peacocks sweep symmetrically inward as you scroll!
      gsap.fromTo(
        '.profile-peacock-l',
        { xPercent: -50, yPercent: 20, opacity: 0.1 },
        {
          xPercent: 0,
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: '.profile-peacocks-stage',
            start: 'top 98%',
            end: 'top 60%',
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        '.profile-peacock-r',
        { xPercent: 50, yPercent: 20, opacity: 0.1 },
        {
          xPercent: 0,
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: '.profile-peacocks-stage',
            start: 'top 98%',
            end: 'top 60%',
            scrub: 0.55,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [isOpen] }
  );

  return (
    <section
      ref={sectionRef}
      className="stage-3d bg-watercolor-paper relative z-10 overflow-hidden pt-14 pb-36 text-center"
    >
      <img
        src="/art/backdrop-gunung-salak.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-14"
      />

      {/* Side Botanical Parallax Accents */}
      <img
        src="/art/foliage-left.png"
        alt=""
        aria-hidden="true"
        className="profile-flora-left gpu-layer pointer-events-none absolute top-14 -left-8 w-[36%] opacity-52"
      />
      <img
        src="/art/floral-corner.png"
        alt=""
        aria-hidden="true"
        className="profile-flora-right gpu-layer pointer-events-none absolute top-12 -right-10 w-[46%] -scale-x-100 rotate-12 opacity-70"
      />

      <div className="profile-header relative z-10 mx-auto flex max-w-[340px] flex-col items-center px-5">
        <p className="profile-reveal font-editorial text-xl italic text-[#C29642]">
          Sampurasun
        </p>

        <h2 className="profile-reveal font-editorial mt-1 text-[1.65rem] leading-snug font-semibold text-[#2B4954]">
          Assalamu&rsquo;alaikum Wr. Wb.
        </h2>

        <p className="profile-reveal mt-3 text-[13.5px] leading-[1.75] text-[#4C656E]">
          Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i serta kerabat
          sekalian untuk menghadiri acara tasyakuran Walimatul Khitan putra kami:
        </p>

        {/* Interactive 3D Touch-Tilt + Levitating Portrait of Nadim */}
        <div className="profile-portrait-3d gpu-layer preserve-3d relative mt-8 mb-6 w-[224px]">
          <Sparkles
            aria-hidden="true"
            className="animate-sparkle pointer-events-none absolute -top-3 -right-3 z-20 h-4 w-4 text-[#C29642]"
          />
          <Sparkles
            aria-hidden="true"
            className="animate-sparkle-slow pointer-events-none absolute -bottom-2.5 -left-3 z-20 h-4 w-4 text-[#C29642]"
          />
          <TiltCard3D floatIdle maxTilt={10} className="portrait-matte w-full">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#E8E4DA]">
              <img
                src="/images/nadim-hero.jpg"
                alt="Nadim Athar Muammar"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </TiltCard3D>
        </div>

        {/* Child Name (Calligraphic Ink Reveal) & Parents */}
        <div className="profile-name-group flex flex-col items-center">
          <h3 className="profile-script-ink gpu-layer font-script px-2 text-[2.75rem] leading-[1.14] font-normal text-[#2B4954]">
            Nadim Athar Muammar
          </h3>

          <div className="profile-divider my-3 h-px w-24 origin-center bg-gradient-to-r from-transparent via-[#C29642]/80 to-transparent" />

          <p className="profile-name-reveal text-xs font-medium tracking-wide text-[#5C737B]">
            Putra tercinta dari
          </p>

          <p className="profile-name-reveal font-editorial mt-1.5 text-[1.35rem] leading-snug font-semibold text-[#2B4954]">
            Ibu Iis Aisyah
          </p>
          <p className="profile-name-reveal font-editorial text-base italic text-[#C29642]">&amp;</p>
          <p className="profile-name-reveal font-editorial text-[1.35rem] leading-snug font-semibold text-[#2B4954]">
            Bapak (Alm.) Ade Maftuh
          </p>
        </div>
      </div>

      {/* Symmetrical Twin Sundanese Peacocks & Florals Sweeping Inward + Continuous Living Poise */}
      <div className="profile-peacocks-stage pointer-events-none absolute inset-x-0 -bottom-2 z-10 h-36">
        <img
          src="/art/floral-corner.png"
          alt=""
          className="animate-sway absolute -bottom-2 -left-6 w-[46%] opacity-90"
        />
        <img
          src="/art/floral-corner.png"
          alt=""
          className="animate-sway-right absolute -right-6 -bottom-2 w-[46%] opacity-90"
        />
        <div className="profile-peacock-l gpu-layer absolute bottom-0 left-1 w-[43%]">
          <img
            src="/art/merak-sunda.png"
            alt=""
            className="animate-peacock w-full drop-shadow-[0_6px_14px_rgba(30,52,60,0.2)]"
          />
        </div>
        <div className="profile-peacock-r gpu-layer absolute right-1 bottom-0 w-[43%]">
          <img
            src="/art/merak-sunda.png"
            alt=""
            className="animate-peacock-right w-full drop-shadow-[0_6px_14px_rgba(30,52,60,0.2)]"
          />
        </div>
      </div>
    </section>
  );
}

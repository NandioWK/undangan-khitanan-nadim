import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function QuranOpening({ isOpen }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (!isOpen) return;

      gsap.fromTo(
        '.quran-bg-parallax',
        { yPercent: -12, scale: 1.14 },
        {
          yPercent: 12,
          scale: 1.0,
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
        '.quran-monogram',
        { scale: 0.65, y: 38, rotateY: -25, opacity: 0 },
        {
          scale: 1,
          y: 0,
          rotateY: 0,
          opacity: 1,
          duration: 0.95,
          ease: 'back.out(1.4)',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Animated gold curve stroke-draw under NA monogram
      gsap.fromTo(
        '.monogram-arc',
        { strokeDashoffset: 120 },
        {
          strokeDashoffset: 0,
          duration: 1.05,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Calligraphic Arabic sweep + 3D rise
      gsap.fromTo(
        '.quran-arabic-sweep',
        { clipPath: 'inset(0 0 100% 0)', y: 26, opacity: 0 },
        {
          clipPath: 'inset(0 0 0% 0)',
          y: 0,
          opacity: 1,
          stagger: 0.16,
          duration: 0.95,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Expanding center gold hairline rule
      gsap.fromTo(
        '.quran-divider',
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.quran-divider',
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.quran-reveal',
        { y: 38, rotateX: 16, opacity: 0 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.85,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [isOpen] }
  );

  return (
    <section
      ref={sectionRef}
      className="stage-3d bg-priangan-teal relative z-10 overflow-hidden px-7 py-16 text-center text-[#FAF7F0]"
    >
      {/* Drifting misty Gunung Salak watercolor watermark with scroll parallax */}
      <img
        src="/art/backdrop-gunung-salak.jpg"
        alt=""
        aria-hidden="true"
        className="quran-bg-parallax animate-mist-drift pointer-events-none absolute inset-0 h-full w-full object-cover opacity-16 mix-blend-luminosity"
      />

      {/* Twinkling Corner Sparkles */}
      <Sparkles
        aria-hidden="true"
        className="animate-sparkle pointer-events-none absolute top-9 left-7 h-3.5 w-3.5 text-[#E6CE93]/75"
      />
      <Sparkles
        aria-hidden="true"
        className="animate-sparkle-slow pointer-events-none absolute right-8 bottom-10 h-3.5 w-3.5 text-[#E6CE93]/70"
      />

      <div className="preserve-3d relative z-10 mx-auto flex max-w-[340px] flex-col items-center">
        {/* Elegant Interlocking Monogram NA (Nadim Athar) */}
        <div className="quran-monogram gpu-layer mb-5 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <span className="font-display text-[2.45rem] leading-none font-medium tracking-[-0.06em] text-[#FAF7F0]">
              N<span className="text-[#E6CE93]">A</span>
            </span>
          </div>
          <svg
            viewBox="0 0 90 12"
            fill="none"
            className="mt-1 h-2.5 w-16"
            aria-hidden="true"
          >
            <path
              className="monogram-arc"
              pathLength="120"
              d="M4 8 C26 2, 64 2, 86 8"
              stroke="#E6CE93"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeDasharray="120"
              strokeDashoffset="120"
              opacity="0.9"
            />
          </svg>
        </div>

        {/* Arabic Basmalah */}
        <p
          lang="ar"
          className="quran-arabic-sweep gpu-layer font-arabic text-[1.52rem] leading-relaxed text-[#F5E6BE]"
        >
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>

        {/* Authentic QS. Yunus : 58 — Bergembira atas Karunia & Rahmat Allah */}
        <p
          lang="ar"
          className="quran-arabic-sweep gpu-layer font-arabic mt-4 text-[1.42rem] leading-[2.25] text-[#FAF7F0]"
        >
          قُلْ بِفَضْلِ اللّٰهِ وَبِرَحْمَتِهِ فَبِذَٰلِكَ فَلْيَفْرَحُوا هُوَ خَيْرٌ مِمَّا يَجْمَعُونَ
        </p>

        <div className="quran-divider my-4 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[#E6CE93]/75 to-transparent" />

        <p className="quran-reveal gpu-layer text-[13px] leading-[1.8] text-[#EEF2F3]/92">
          &ldquo;Katakanlah (Muhammad), &lsquo;Dengan karunia Allah dan rahmat-Nya, hendaklah
          dengan itu mereka bergembira. Itu lebih baik daripada apa yang mereka
          kumpulkan.&rsquo;&rdquo;
        </p>

        <p className="quran-reveal gpu-layer font-editorial mt-3.5 text-base font-semibold tracking-wider text-[#F0DAA3]">
          (QS. Yunus : 58)
        </p>
      </div>
    </section>
  );
}

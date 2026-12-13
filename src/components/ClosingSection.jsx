import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles } from 'lucide-react';
import TiltCard3D from './TiltCard3D';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ClosingSection({ isOpen }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (!isOpen) return;

      gsap.fromTo(
        '.closing-portrait-3d',
        { rotateX: 22, scale: 0.82, y: 56, opacity: 0.12 },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            end: 'top 46%',
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        '.closing-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.09,
          duration: 0.85,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Calligraphic ink sweep on closing script signature
      gsap.fromTo(
        '.closing-script-ink',
        { clipPath: 'inset(0 100% 0 0)', opacity: 0.2 },
        {
          clipPath: 'inset(0 0% 0 0)',
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Sweeping bottom roses, Pendopo & Peacock finale
      gsap.fromTo(
        '.closing-floral-l',
        { xPercent: -36, yPercent: 20, opacity: 0.2 },
        {
          xPercent: 0,
          yPercent: 0,
          opacity: 0.95,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            end: 'bottom bottom',
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        '.closing-pendopo-r',
        { xPercent: 26, opacity: 0.2 },
        {
          xPercent: 0,
          opacity: 0.84,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            end: 'bottom bottom',
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        '.closing-peacock-r',
        { xPercent: 42, yPercent: 20, opacity: 0.2 },
        {
          xPercent: 0,
          yPercent: 0,
          opacity: 0.95,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            end: 'bottom bottom',
            scrub: 0.55,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [isOpen] }
  );

  return (
    <footer
      ref={sectionRef}
      className="stage-3d bg-watercolor-paper relative z-10 overflow-hidden pt-12 pb-48 text-center"
    >
      <img
        src="/art/backdrop-gunung-salak.jpg"
        alt=""
        aria-hidden="true"
        className="animate-mist-drift pointer-events-none absolute inset-0 h-full w-full object-cover opacity-26"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(246,243,236,0.92) 0%, rgba(246,243,236,0.72) 55%, rgba(246,243,236,0.35) 100%)',
        }}
      />

      {/* Closing Botanicals, Pendopo Sunda & Sundanese Peacock */}
      <div className="closing-floral-l gpu-layer pointer-events-none absolute -bottom-4 -left-7 w-[54%]">
        <img src="/art/floral-corner.png" alt="" className="animate-sway w-full" />
      </div>
      <img
        src="/art/pendopo-sunda.png"
        alt=""
        aria-hidden="true"
        className="closing-pendopo-r gpu-layer pointer-events-none absolute -right-7 bottom-8 w-[50%]"
      />
      <div className="closing-peacock-r gpu-layer pointer-events-none absolute -right-4 -bottom-3 w-[44%]">
        <img
          src="/art/merak-sunda.png"
          alt=""
          className="animate-peacock-right w-full drop-shadow-[0_6px_14px_rgba(30,52,60,0.2)]"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[330px] flex-col items-center px-5">
        <div className="closing-portrait-3d gpu-layer preserve-3d relative mb-7 w-[184px]">
          <Sparkles
            aria-hidden="true"
            className="animate-sparkle pointer-events-none absolute -top-2.5 -right-2.5 z-20 h-4 w-4 text-[#C29642]"
          />
          <TiltCard3D floatIdle maxTilt={9} className="portrait-matte w-full">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#E8E4DA]">
              <img
                src="/images/nadim-tahfidz.jpg"
                alt="Nadim Athar Muammar"
                className="h-full w-full object-cover object-[50%_18%]"
              />
            </div>
          </TiltCard3D>
        </div>

        <div className="closing-copy flex flex-col items-center">
          <p className="closing-reveal text-[13.5px] leading-[1.8] text-[#3D5761]">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami, apabila Bapak/Ibu/Saudara/i
            berkenan hadir dan memberikan doa restu. Atas kehadiran dan doa restunya, kami
            mengucapkan terima kasih.
          </p>

          <p className="closing-reveal font-editorial mt-5 text-[1.45rem] font-semibold italic text-[#2B4954]">
            Wassalamu&rsquo;alaikum Wr. Wb.
          </p>

          <p className="closing-reveal font-editorial mt-1.5 text-xl font-semibold italic text-[#B68936]">
            Hatur Nuhun
          </p>

          <p className="closing-script-ink gpu-layer font-script mt-4 px-2 text-[2.55rem] leading-tight text-[#2B4954]">
            Nadim Athar Muammar
          </p>

          <p className="closing-reveal mt-2 text-xs font-semibold text-[#4A646D]">
            Ibu Iis Aisyah &amp; Keluarga
          </p>
          <p className="closing-reveal mt-0.5 text-[11px] text-[#6B8189]">
            (Alm. Bapak Ade Maftuh)
          </p>

          {/* Turut Mengundang */}
          <div className="closing-reveal mt-6 w-full max-w-[272px] rounded-2xl border border-[#C29642]/35 bg-[#FAF7F0]/86 px-5 py-3.5 shadow-[0_8px_22px_rgba(38,62,70,0.08)] backdrop-blur-sm">
            <p className="font-editorial text-[13px] font-semibold tracking-[0.14em] text-[#B68936] uppercase">
              Turut Mengundang
            </p>
            <div className="mx-auto my-2 h-px w-12 bg-gradient-to-r from-transparent via-[#C29642]/60 to-transparent" />
            <ol className="space-y-1 text-center text-[12px] font-medium leading-[1.55] text-[#2B4954]">
              <li>1. Bp. Abu Bakar Hasanah (Kakek)</li>
              <li>2. Bp. Hasanudin (Kakek)</li>
            </ol>
          </div>
        </div>
      </div>
    </footer>
  );
}

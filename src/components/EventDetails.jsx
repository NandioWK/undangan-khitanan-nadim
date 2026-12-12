import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MapPin, Copy, Check, Sparkles } from 'lucide-react';
import { KujangDivider } from './SundaneseOrnaments';
import TiltCard3D from './TiltCard3D';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EVENT_ISO = '2026-12-28T10:00:00+07:00';
const FULL_ADDRESS =
  'Gang Mekar No. 20, RT.2/RW.10, Cipaku, Bogor Selatan, Kota Bogor, Jawa Barat';
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Gang+Mekar+No.+20+RT.2+RW.10+Cipaku+Bogor+Selatan+Kota+Bogor+Jawa+Barat';

function computeTimeLeft() {
  const diff = new Date(EVENT_ISO).getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function EventDetails({ isOpen }) {
  const sectionRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(computeTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (!isOpen) return;

      gsap.fromTo(
        '.std-kujang',
        { scaleX: 0.35, opacity: 0 },
        {
          scaleX: 1,
          opacity: 0.95,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.std-reveal',
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.82,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // 3D card-flip cascading countdown tiles
      gsap.fromTo(
        '.countdown-tile',
        { y: 34, scale: 0.72, rotateY: -45, rotateX: 18, opacity: 0 },
        {
          y: 0,
          scale: 1,
          rotateY: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.09,
          duration: 0.78,
          ease: 'back.out(1.45)',
          force3D: true,
          scrollTrigger: {
            trigger: '.countdown-row',
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Bold scrubbed 3D perspective rise on the Watercolor Event Card
      gsap.fromTo(
        '.event-watercolor-card',
        { rotateX: 22, y: 68, scale: 0.86, opacity: 0.16 },
        {
          rotateX: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: '.event-watercolor-card',
            start: 'top 96%',
            end: 'top 42%',
            scrub: 0.55,
          },
        }
      );

      // Inner Pendopo & Floral parallax glide inside the Event Card
      gsap.fromTo(
        '.event-card-pendopo',
        { xPercent: 28, opacity: 0.25 },
        {
          xPercent: 0,
          opacity: 0.86,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: '.event-watercolor-card',
            start: 'top 92%',
            end: 'top 42%',
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        '.event-card-floral',
        { xPercent: -28, opacity: 0.25 },
        {
          xPercent: 0,
          opacity: 0.9,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: '.event-watercolor-card',
            start: 'top 92%',
            end: 'top 42%',
            scrub: 0.55,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [isOpen] }
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(FULL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="save-the-date"
      ref={sectionRef}
      className="stage-3d bg-priangan-teal relative z-10 overflow-hidden px-5 py-16 text-center text-[#FAF7F0]"
    >
      <img
        src="/art/backdrop-gunung-salak.jpg"
        alt=""
        aria-hidden="true"
        className="animate-mist-drift pointer-events-none absolute inset-0 h-full w-full object-cover opacity-14 mix-blend-luminosity"
      />

      <div className="relative z-10 mx-auto max-w-[360px]">
        <div className="std-kujang flex justify-center">
          <KujangDivider className="h-7 w-44" />
        </div>

        <h2 className="std-reveal font-editorial mt-2 text-[2.15rem] leading-tight font-medium text-[#FAF7F0]">
          Save The Date
        </h2>

        <p className="std-reveal mx-auto mt-2.5 max-w-[300px] text-[13px] leading-relaxed text-[#E4ECEE]/90">
          Dengan memohon rahmat dan ridho Allah SWT, kami menanti kehadiran serta doa restu di
          hari istimewa ananda.
        </p>

        {/* 3D Flipping Frosted Translucent Countdown Tiles */}
        <div className="countdown-row stage-3d mt-6 mb-9">
          {timeLeft ? (
            <div className="grid grid-cols-4 gap-2.5">
              {[
                { label: 'Hari', value: String(timeLeft.days), isSec: false },
                { label: 'Jam', value: String(timeLeft.hours), isSec: false },
                { label: 'Menit', value: String(timeLeft.minutes), isSec: false },
                { label: 'Detik', value: String(timeLeft.seconds), isSec: true },
              ].map((item) => (
                <div
                  key={item.label}
                  className="countdown-tile gpu-layer rounded-xl border border-white/20 bg-white/12 px-2 py-3 shadow-[0_8px_20px_rgba(16,32,38,0.22)] backdrop-blur-sm"
                >
                  <p
                    key={item.isSec ? item.value : item.label}
                    className={`font-editorial text-[1.55rem] leading-none font-semibold text-[#FAF7F0] tabular-nums ${
                      item.isSec ? 'animate-second-pop' : ''
                    }`}
                  >
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-[11px] font-medium text-[#E4ECEE]/85">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-white/20 bg-white/12 px-4 py-3 text-sm font-medium text-[#F5E6BE]">
              Hari Bahagia Walimatul Khitan Telah Tiba
            </div>
          )}
        </div>

        {/* Interactive 3D Touch-Tilt Illustrated Watercolor Event Card */}
        <div className="event-watercolor-card gpu-layer preserve-3d">
          <TiltCard3D
            maxTilt={7}
            className="relative overflow-hidden rounded-[22px] border border-[#DFD7C8] bg-[#F6F3EC] px-6 py-10 text-[#2B4954] shadow-[0_22px_50px_rgba(16,32,38,0.42)]"
          >
            <img
              src="/art/backdrop-gunung-salak.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18"
            />

            <div className="pointer-events-none absolute inset-3 rounded-[16px] border border-[#C29642]/40" />

            <Sparkles
              aria-hidden="true"
              className="animate-sparkle pointer-events-none absolute top-5 right-5 z-10 h-3.5 w-3.5 text-[#C29642]"
            />
            <Sparkles
              aria-hidden="true"
              className="animate-sparkle-slow pointer-events-none absolute top-5 left-5 z-10 h-3.5 w-3.5 text-[#C29642]"
            />

            {/* Corner Botanical Roses (Left) & Sundanese Pendopo (Bottom-Right) */}
            <div className="event-card-floral gpu-layer pointer-events-none absolute -bottom-5 -left-8 w-[52%]">
              <img src="/art/floral-corner.png" alt="" className="animate-sway w-full" />
            </div>
            <img
              src="/art/pendopo-sunda.png"
              alt=""
              aria-hidden="true"
              className="event-card-pendopo gpu-layer pointer-events-none absolute -right-7 -bottom-3 w-[52%]"
            />

            <div className="relative z-10 flex flex-col items-center">
              <p className="font-editorial text-sm italic tracking-wider text-[#B68936]">
                Waktos &amp; Tempat Acara
              </p>
              <h3 className="font-editorial mt-1 text-[2rem] leading-tight font-semibold text-[#2B4954]">
                Walimatul Khitan
              </h3>

              <div className="my-3 flex justify-center">
                <KujangDivider className="h-5 w-40" />
              </div>

              <p className="mt-1 text-[13px] font-bold tracking-[0.14em] text-[#2B4954]">
                SENIN, 28 DESEMBER 2026
              </p>

              <p className="mt-2.5 text-[13.5px] font-medium text-[#4A646D]">
                Pukul 10.00 WIB s/d Selesai
              </p>

              <div className="my-4 h-px w-16 bg-[#C29642]/45" />

              <p className="text-[12.5px] font-semibold text-[#2B4954]">
                Kediaman Keluarga
              </p>
              <p className="mt-1 max-w-[265px] text-[13px] leading-[1.65] text-[#4A646D]">
                {FULL_ADDRESS}
              </p>

              <div className="mt-6 flex flex-col items-center gap-2.5">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile btn-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-[#4B707D] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FAF8F2] shadow-[0_8px_20px_rgba(45,75,86,0.28)]"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Lihat Lokasi</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="btn-tactile inline-flex items-center justify-center gap-1.5 rounded-full border border-[#4B707D]/35 bg-[#FAF7F0]/90 px-4 py-1.5 text-[11.5px] font-medium text-[#365763] backdrop-blur-xs"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#2F6B4E]" />
                      <span className="text-[#2F6B4E]">Alamat Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Salin Alamat</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}

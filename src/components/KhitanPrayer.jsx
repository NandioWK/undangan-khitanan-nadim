import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { X, Sparkles } from 'lucide-react';
import { KujangDivider } from './SundaneseOrnaments';
import TiltCard3D from './TiltCard3D';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const GALLERY_PHOTOS = [
  {
    id: 'tahfidz',
    src: '/images/nadim-tahfidz.jpg',
    alt: 'Nadim Athar Muammar saat Lomba Tahfidz RA Al-Kautsar',
    caption: 'Semangat Lomba Tahfidz',
    objectClass: 'object-[50%_18%]',
  },
  {
    id: 'candid',
    src: '/images/nadim-candid.jpg',
    alt: 'Nadim Athar Muammar tersenyum ceria mengenakan baju koko putih kotak biru',
    caption: 'Ceria & Penuh Syukur',
    objectClass: 'object-[50%_15%]',
  },
  {
    id: 'hero',
    src: '/images/nadim-hero.jpg',
    alt: 'Nadim Athar Muammar mengenakan gamis putih dan sorban memberi salam',
    caption: 'Salam Hangat & Penuh Doa',
    objectClass: 'object-top',
  },
];

export default function KhitanPrayer({ isOpen }) {
  const sectionRef = useRef(null);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  useGSAP(
    () => {
      if (!isOpen) return;

      // Scrubbed botanical foliage parallax on edges
      gsap.fromTo(
        '.prayer-foliage-l',
        { y: 38, xPercent: -18 },
        {
          y: -44,
          xPercent: 5,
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
        '.prayer-foliage-r',
        { y: 42, xPercent: 18 },
        {
          y: -40,
          xPercent: -5,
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

      // Prayer heading entrance
      gsap.fromTo(
        '.prayer-reveal',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.85,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: '.prayer-block',
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Scrubbed 3D prayer parchment rise
      gsap.fromTo(
        '.prayer-card-3d',
        { rotateX: 18, y: 52, scale: 0.88, opacity: 0.14 },
        {
          rotateX: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: '.prayer-card-3d',
            start: 'top 95%',
            end: 'top 48%',
            scrub: 0.55,
          },
        }
      );

      // Calligraphic vertical clip-path reveal on Arabic prayer text
      gsap.fromTo(
        '.prayer-arabic-ink',
        { clipPath: 'inset(0 0 100% 0)', opacity: 0.15 },
        {
          clipPath: 'inset(0 0 0% 0)',
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.prayer-card-3d',
            start: 'top 76%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Editorial Gallery Cards — expressive 3D directional flips
      gsap.fromTo(
        '.gallery-card-left',
        { x: -38, y: 50, rotateY: 18, rotateZ: -3, scale: 0.86, opacity: 0 },
        {
          x: 0,
          y: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
          opacity: 1,
          duration: 0.92,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.gallery-card-right',
        { x: 38, y: 50, rotateY: -18, rotateZ: 3, scale: 0.86, opacity: 0 },
        {
          x: 0,
          y: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
          opacity: 1,
          duration: 0.92,
          delay: 0.12,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.gallery-card-featured',
        { y: 60, rotateX: 20, scale: 0.86, opacity: 0.12 },
        {
          y: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: '.gallery-card-featured',
            start: 'top 96%',
            end: 'top 50%',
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
      className="stage-3d bg-watercolor-paper relative z-10 overflow-hidden px-5 pt-16 pb-16 text-center"
    >
      {/* Subtle botanical framing with scrubbed parallax + gentle sway */}
      <div className="prayer-foliage-l gpu-layer pointer-events-none absolute top-10 -left-10 w-[36%] opacity-42">
        <img src="/art/foliage-left.png" alt="" className="animate-sway w-full" />
      </div>
      <div className="prayer-foliage-r gpu-layer pointer-events-none absolute top-44 -right-10 w-[36%] opacity-36">
        <div className="w-full -scale-x-100">
          <img src="/art/foliage-left.png" alt="" className="animate-sway w-full" />
        </div>
      </div>

      {/* Part 1: Doa Walimatul Khitan */}
      <div className="prayer-block relative z-10 mx-auto max-w-[345px]">
        <p className="prayer-reveal font-editorial text-lg italic text-[#B68936]">
          Untaian Doa Restu
        </p>
        <h2 className="prayer-reveal font-editorial mt-1 text-[2rem] leading-tight font-semibold text-[#2B4954]">
          Doa Walimatul Khitan
        </h2>

        <div className="prayer-reveal my-3 flex justify-center">
          <KujangDivider className="h-5 w-40" />
        </div>

        <div className="prayer-card-3d gpu-layer preserve-3d mt-5">
          <TiltCard3D
            maxTilt={6}
            className="relative rounded-[22px] border border-[#D8CEBC] bg-white/82 px-5 py-7 shadow-[0_14px_34px_rgba(38,62,70,0.09)] backdrop-blur-xs"
          >
            <Sparkles
              aria-hidden="true"
              className="animate-sparkle pointer-events-none absolute top-4 right-4 h-3.5 w-3.5 text-[#C29642]/80"
            />

            <p
              lang="ar"
              className="prayer-arabic-ink font-arabic text-[1.42rem] leading-[2.3] text-[#2B4954]"
            >
              اَللّٰهُمَّ وَفِّقْنَا وَإِيَّاهُ لِطَاعَتِكَ، وَاجْعَلْهُ وَلَدًا صَالِحًا بَارًّا بِوَالِدَيْهِ، وَبَارِكْ لَهُ فِي عُمْرِهِ وَعِلْمِهِ وَرِزْقِهِ، وَاحْفَظْهُ مِنْ كُلِّ سُوْءٍ وَمَكْرُوْهٍ
            </p>

            <div className="mx-auto my-4 h-px w-20 bg-[#C29642]/45" />

            <p className="font-editorial text-[15px] leading-relaxed italic text-[#5B727A]">
              &ldquo;Allahumma waffiqna wa iyyahu li tha&rsquo;atika, waj&rsquo;alhu waladan
              shalihan barran bi walidaihi, wa barik lahu fi &lsquo;umrihi wa &lsquo;ilmihi wa
              rizqihi, wahfazhhu min kulli su&rsquo;in wa makruh.&rdquo;
            </p>

            <p className="mt-3.5 text-[13px] leading-[1.75] text-[#3D5862]">
              &ldquo;Ya Allah, bimbinglah kami dan ananda dalam ketaatan kepada-Mu, jadikanlah ia
              anak yang sholeh lagi berbakti kepada kedua orang tuanya, berkahilah umur, ilmu, dan
              rezekinya, serta lindungilah ia dari segala keburukan dan bahaya.&rdquo;
            </p>

            <p className="font-editorial mt-4 text-lg font-semibold italic text-[#B68936]">
              Aamiin Ya Rabbal &lsquo;Alamiin
            </p>
          </TiltCard3D>
        </div>
      </div>

      {/* Part 2: Editorial Galeri Foto */}
      <div className="relative z-10 mx-auto mt-14 max-w-[356px]">
        <h2 className="font-editorial text-[2rem] font-medium text-[#7A5E35]">
          Galeri Foto
        </h2>
        <p className="mt-1 text-xs text-[#647B82]">
          Ketuk foto untuk memperbesar
        </p>

        <div className="gallery-grid stage-3d mt-6 space-y-3.5">
          {/* Top 2 side-by-side portrait cards */}
          <div className="grid grid-cols-2 gap-3.5">
            {GALLERY_PHOTOS.slice(0, 2).map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                aria-label={`Perbesar foto: ${photo.caption}`}
                className={`${
                  idx === 0 ? 'gallery-card-left' : 'gallery-card-right'
                } gpu-layer btn-tactile group overflow-hidden rounded-[20px] bg-white p-1.5 text-left shadow-[0_12px_28px_rgba(36,58,66,0.13)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#375B67]`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[15px] bg-[#E8E4DA]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={`h-full w-full object-cover transition-transform duration-500 group-active:scale-105 ${photo.objectClass}`}
                  />
                </div>
                <p className="font-editorial mt-1.5 truncate px-1 pb-0.5 text-center text-sm font-semibold text-[#365560]">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>

          {/* Bottom grand featured portrait card */}
          {(() => {
            const featured = GALLERY_PHOTOS[2];
            return (
              <div className="gallery-card-featured gpu-layer preserve-3d">
                <TiltCard3D maxTilt={7}>
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(featured)}
                    aria-label={`Perbesar foto: ${featured.caption}`}
                    className="btn-tactile block w-full overflow-hidden rounded-[22px] bg-white p-2 text-left shadow-[0_14px_34px_rgba(36,58,66,0.15)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#375B67]"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[#E8E4DA]">
                      <img
                        src={featured.src}
                        alt={featured.alt}
                        className={`h-full w-full object-cover ${featured.objectClass}`}
                      />
                    </div>
                    <p className="font-editorial mt-2 pb-0.5 text-center text-base font-semibold text-[#365560]">
                      {featured.caption}
                    </p>
                  </button>
                </TiltCard3D>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Springy Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.caption}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#182B32]/82 p-5 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-lightbox-pop relative w-full max-w-[360px] overflow-hidden rounded-[26px] bg-[#FAF7F0] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Tutup pratinjau foto"
              className="btn-tactile absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#2B4954]/85 text-white shadow-md"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[#E8E4DA]">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                className={`h-full w-full object-cover ${lightboxPhoto.objectClass}`}
              />
            </div>
            <p className="font-editorial py-3 text-center text-lg font-semibold text-[#2B4954]">
              {lightboxPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

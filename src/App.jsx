import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import CinematicOpeningHero from './components/CinematicOpeningHero';
import QuranOpening from './components/QuranOpening';
import ChildProfile from './components/ChildProfile';
import EventDetails from './components/EventDetails';
import KhitanPrayer from './components/KhitanPrayer';
import ClosingSection from './components/ClosingSection';
import AudioControl from './components/AudioControl';
import AmbientPetalsOverlay from './components/AmbientPetalsOverlay';
import { sundaneseAudio } from './audio/sundaneseAudio';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Critical for mobile Chrome / iOS Safari so URL bar show/hide never breaks scroll triggers
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  const appRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  const recipientName = useMemo(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get('to');
      if (raw && raw.trim().length > 0) {
        return raw.trim().slice(0, 64);
      }
    } catch {
      // Fallback to default greeting
    }
    return 'Bapak/Ibu/Saudara/i';
  }, []);

  // Lock vertical scroll while Cover & 3D opening sequence play
  useEffect(() => {
    if (!isOpen) {
      document.documentElement.classList.add('cover-locked');
      document.body.classList.add('cover-locked');
      window.scrollTo(0, 0);
    } else {
      document.documentElement.classList.remove('cover-locked');
      document.body.classList.remove('cover-locked');
    }
    return () => {
      document.documentElement.classList.remove('cover-locked');
      document.body.classList.remove('cover-locked');
    };
  }, [isOpen]);

  // Politely pause audio when mobile tab goes background
  useEffect(() => {
    let wasPlaying = false;
    const handleVisibility = () => {
      if (document.hidden) {
        wasPlaying = sundaneseAudio.playing;
        if (wasPlaying) {
          sundaneseAudio.pause();
          setAudioPlaying(false);
        }
      } else if (wasPlaying) {
        sundaneseAudio.start().then((ok) => setAudioPlaying(ok));
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      sundaneseAudio.dispose();
    };
  }, []);

  // Recalculate all ScrollTrigger positions cleanly after DOM unlocks & images/fonts settle
  useGSAP(
    () => {
      if (!isOpen) return;

      let raf1 = 0;
      let raf2 = 0;
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh(true);
        });
      });

      const t = window.setTimeout(() => ScrollTrigger.refresh(true), 400);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh(true));
      }

      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
        window.clearTimeout(t);
      };
    },
    { scope: appRef, dependencies: [isOpen] }
  );

  const handleStartAudio = async () => {
    const ok = await sundaneseAudio.start();
    setAudioPlaying(ok);
  };

  const handleToggleAudio = async () => {
    const playing = await sundaneseAudio.toggle();
    setAudioPlaying(playing);
  };

  // Remove body scroll lock SYNCHRONOUSLY before React mounts child ScrollTriggers!
  const handleUnlockScroll = () => {
    document.documentElement.classList.remove('cover-locked');
    document.body.classList.remove('cover-locked');
    setIsOpen(true);
  };

  const handleSaveTheDate = () => {
    const el = document.getElementById('save-the-date');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-desktop-priangan relative min-h-[100dvh] w-full overflow-x-clip">
      <div
        ref={appRef}
        className="relative mx-auto min-h-[100dvh] w-full max-w-[430px] overflow-x-clip bg-[#F6F3EC] shadow-[0_0_90px_rgba(10,22,26,0.72)]"
      >
        {/* Persistent Floating Rose/Melati Petals, Golden Butterflies & Twinkling Sparkles */}
        <AmbientPetalsOverlay />

        <CinematicOpeningHero
          recipientName={recipientName}
          isOpen={isOpen}
          onStartAudio={handleStartAudio}
          onUnlockScroll={handleUnlockScroll}
          onSaveTheDate={handleSaveTheDate}
        />

        <main aria-hidden={!isOpen}>
          <QuranOpening isOpen={isOpen} />
          <ChildProfile isOpen={isOpen} />
          <EventDetails isOpen={isOpen} />
          <KhitanPrayer isOpen={isOpen} />
          <ClosingSection isOpen={isOpen} />
        </main>

        <AudioControl
          isPlaying={audioPlaying}
          onToggle={handleToggleAudio}
          visible={isOpen}
        />
      </div>
    </div>
  );
}

/**
 * Custom Inline SVG Royal Sundanese Ornaments:
 * - GununganCrest: Priangan Gunungan / Kayon + Siger crown spire
 * - MegaMendungCloud: West Java Mega Mendung stylized cloud accent
 * - KujangDivider: Symmetrical twin Kujang filigree divider
 * - CornerFiligree: Priangan gold corner flourishes for 3D glass cards
 */

export function GununganCrest({ className = 'w-28 h-24' }) {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sundaGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E199" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A7218" />
        </linearGradient>
      </defs>
      {/* Outer Gunungan Spire */}
      <path
        d="M90 6 C96 28, 122 48, 146 78 C156 91, 162 108, 152 122 C136 128, 114 130, 90 130 C66 130, 44 128, 28 122 C18 108, 24 91, 34 78 C58 48, 84 28, 90 6 Z"
        stroke="url(#sundaGoldGrad)"
        strokeWidth="1.8"
        fill="rgba(212, 175, 55, 0.06)"
      />
      {/* Inner Siger Crown Curves */}
      <path
        d="M90 22 C96 42, 115 58, 132 82 C139 92, 142 104, 134 114 C121 119, 106 120, 90 120 C74 120, 59 119, 46 114 C38 104, 41 92, 48 82 C65 58, 84 42, 90 22 Z"
        stroke="url(#sundaGoldGrad)"
        strokeWidth="1.2"
        strokeDasharray="3 2"
        opacity="0.85"
      />
      {/* Central Tree of Life / Kalpataru Axis */}
      <path
        d="M90 34 V116"
        stroke="url(#sundaGoldGrad)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Symmetrical Lotus Petals */}
      <path
        d="M90 54 C104 54, 114 66, 112 78 C102 78, 94 70, 90 62 C86 70, 78 78, 68 78 C66 66, 76 54, 90 54 Z"
        stroke="url(#sundaGoldGrad)"
        strokeWidth="1.3"
        fill="rgba(212, 175, 55, 0.14)"
      />
      <path
        d="M90 78 C108 78, 122 92, 120 105 C106 105, 96 96, 90 88 C84 96, 74 105, 60 105 C58 92, 72 78, 90 78 Z"
        stroke="url(#sundaGoldGrad)"
        strokeWidth="1.3"
        fill="rgba(212, 175, 55, 0.1)"
      />
      {/* Siger Crown Tips */}
      <circle cx="90" cy="6" r="3" fill="#F5E199" />
      <circle cx="90" cy="48" r="2.5" fill="#D4AF37" />
      <circle cx="62" cy="112" r="2" fill="#D4AF37" opacity="0.8" />
      <circle cx="118" cy="112" r="2" fill="#D4AF37" opacity="0.8" />
      {/* Base Pedestal */}
      <path
        d="M42 132 H138"
        stroke="url(#sundaGoldGrad)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MegaMendungCloud({ className = 'w-44 h-12', flip = false }) {
  return (
    <svg
      viewBox="0 0 220 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="megaCloudGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#F3DC8C" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {/* Layered Mega Mendung Swirls */}
      <path
        d="M14 40 C26 40, 30 22, 48 22 C60 22, 66 32, 78 30 C88 28, 92 12, 110 12 C128 12, 132 28, 142 30 C154 32, 160 22, 172 22 C190 22, 194 40, 206 40"
        stroke="url(#megaCloudGrad)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M30 46 C42 46, 46 31, 62 31 C72 31, 78 39, 88 37 C96 35, 100 22, 110 22 C120 22, 124 35, 132 37 C142 39, 148 31, 158 31 C174 31, 178 46, 190 46"
        stroke="url(#megaCloudGrad)"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.72"
      />
      <circle cx="110" cy="34" r="2.2" fill="#D4AF37" opacity="0.75" />
    </svg>
  );
}

export function KujangDivider({ className = 'w-56 h-8' }) {
  return (
    <svg
      viewBox="0 0 260 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kujangLine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
          <stop offset="30%" stopColor="#D4AF37" stopOpacity="0.75" />
          <stop offset="50%" stopColor="#F5E199" stopOpacity="1" />
          <stop offset="70%" stopColor="#D4AF37" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Left & Right filigree lines */}
      <path d="M8 18 H98" stroke="url(#kujangLine)" strokeWidth="1.2" />
      <path d="M162 18 H252" stroke="url(#kujangLine)" strokeWidth="1.2" />
      {/* Left stylized Kujang blade */}
      <path
        d="M122 18 C114 10, 104 10, 96 18 C104 22, 112 24, 122 18 Z"
        stroke="#D4AF37"
        strokeWidth="1.2"
        fill="rgba(212, 175, 55, 0.16)"
      />
      {/* Right stylized Kujang blade */}
      <path
        d="M138 18 C146 10, 156 10, 164 18 C156 22, 148 24, 138 18 Z"
        stroke="#D4AF37"
        strokeWidth="1.2"
        fill="rgba(212, 175, 55, 0.16)"
      />
      {/* Center Sundanese diamond */}
      <path
        d="M130 7 L137 18 L130 29 L123 18 Z"
        stroke="#F5E199"
        strokeWidth="1.3"
        fill="rgba(212, 175, 55, 0.24)"
      />
      <circle cx="130" cy="18" r="2" fill="#FAF5E8" />
    </svg>
  );
}

export function CornerFiligree({ position = 'tl' }) {
  const transforms = {
    tl: '',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };
  const posClasses = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5',
    bl: 'bottom-2.5 left-2.5',
    br: 'bottom-2.5 right-2.5',
  };

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none absolute h-7 w-7 ${posClasses[position]}`}
      style={{ transform: transforms[position] }}
      aria-hidden="true"
    >
      <path
        d="M2 24 V8 C2 4.7 4.7 2 8 2 H24"
        stroke="#D4AF37"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M6 17 V9 C6 7.3 7.3 6 9 6 H17"
        stroke="#F3DC8C"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="6.5" cy="6.5" r="1.6" fill="#D4AF37" fillOpacity="0.85" />
    </svg>
  );
}

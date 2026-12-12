import React from 'react';

interface MascotProps {
  className?: string;
}

/**
 * Neko Samurai Tutor (inspired by user's MASCOT SELECT reference):
 * White lucky cat wearing red/gold samurai kabuto, headphones + bell, holding katana, sakura & stars.
 */
export const NekoSamuraiMascot: React.FC<MascotProps> = ({ className = 'w-32 h-32' }) => (
  <svg viewBox="0 0 180 180" className={className} fill="none" aria-hidden="true">
    {/* Teal Circle Backdrop */}
    <circle cx="90" cy="92" r="56" fill="#2A7B7B" stroke="#18181B" strokeWidth="3.5" />
    {/* Sparkles & Lightning */}
    <path d="M26 52 L30 60 L38 64 L30 68 L26 76 L22 68 L14 64 L22 60 Z" fill="#F2B705" stroke="#18181B" strokeWidth="2" />
    <path d="M144 40 L136 56 H146 L138 72" stroke="#F2B705" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M36 126 L30 138 H38 L32 150" stroke="#F2B705" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {/* Sakura Petals */}
    <circle cx="24" cy="108" r="8" fill="#F27D72" stroke="#18181B" strokeWidth="2" />
    <circle cx="24" cy="108" r="2.5" fill="#F2B705" />
    <ellipse cx="152" cy="110" rx="6" ry="3.5" transform="rotate(-25 152 110)" fill="#F27D72" stroke="#18181B" strokeWidth="1.8" />
    <ellipse cx="136" cy="144" rx="5.5" ry="3" transform="rotate(20 136 144)" fill="#F27D72" stroke="#18181B" strokeWidth="1.8" />

    {/* Cat Body */}
    <path d="M56 144 C56 116 68 104 90 104 C112 104 124 116 124 144 Z" fill="#FFFDF8" stroke="#18181B" strokeWidth="3.5" />
    {/* Raised Lucky Paw */}
    <path d="M56 128 C40 122 34 102 42 90 C48 82 60 88 60 102" fill="#FFFDF8" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="48" cy="96" r="3" fill="#F27D72" />
    {/* Katana */}
    <path d="M138 118 L156 44 L162 48 L144 120 Z" fill="#E4E4E7" stroke="#18181B" strokeWidth="2.8" strokeLinejoin="round" />
    <rect x="132" y="114" width="16" height="5" rx="2" transform="rotate(14 132 114)" fill="#F2B705" stroke="#18181B" strokeWidth="2" />
    <path d="M138 119 L132 142" stroke="#1E3A5F" strokeWidth="6" strokeLinecap="round" />
    <circle cx="136" cy="126" r="7" fill="#FFFDF8" stroke="#18181B" strokeWidth="3" />

    {/* Cat Head */}
    <ellipse cx="90" cy="84" rx="34" ry="28" fill="#FFFDF8" stroke="#18181B" strokeWidth="3.5" />
    {/* Ears */}
    <path d="M62 66 L58 42 L76 58" fill="#FFFDF8" stroke="#18181B" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M118 66 L122 42 L104 58" fill="#FFFDF8" stroke="#18181B" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Samurai Kabuto Helmet */}
    <path d="M54 68 C58 40 122 40 126 68 Z" fill="#D93829" stroke="#18181B" strokeWidth="3.5" />
    <path d="M46 72 L56 60 L62 78 Z" fill="#D93829" stroke="#18181B" strokeWidth="2.8" strokeLinejoin="round" />
    <path d="M134 72 L124 60 L118 78 Z" fill="#D93829" stroke="#18181B" strokeWidth="2.8" strokeLinejoin="round" />
    {/* Gold Kabuto Crest (Kuwagata) */}
    <path d="M84 50 L68 24 L80 34 L90 46 L100 34 L112 24 L96 50 Z" fill="#F2B705" stroke="#18181B" strokeWidth="2.8" strokeLinejoin="round" />
    <circle cx="90" cy="54" r="6.5" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />

    {/* Happy Eyes & Mouth */}
    <path d="M70 80 Q76 72 82 80" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
    <path d="M98 80 Q104 72 110 80" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="66" cy="88" rx="4.5" ry="2.5" fill="#F27D72" />
    <ellipse cx="114" cy="88" rx="4.5" ry="2.5" fill="#F27D72" />
    <path d="M84 88 Q90 98 96 88 Z" fill="#D93829" stroke="#18181B" strokeWidth="2.2" />
    {/* Whiskers */}
    <path d="M52 84 L62 86 M52 92 L62 92 M118 86 L128 84 M118 92 L128 92" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
    {/* Headphones & Bell */}
    <rect x="52" y="96" width="12" height="18" rx="6" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
    <rect x="116" y="96" width="12" height="18" rx="6" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
    <path d="M64 110 Q90 118 116 110" stroke="#D93829" strokeWidth="4" strokeLinecap="round" />
    <circle cx="90" cy="116" r="7" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
  </svg>
);

/**
 * Chibi Kaiju / Godzilla Boss (inspired by user's MASCOT SELECT reference):
 * Dark slate chibi kaiju breathing orange-red fire, red dorsal spikes, red rope collar & gold bell, yuzu gold circle.
 */
export const KaijuGodzillaMascot: React.FC<MascotProps> = ({ className = 'w-32 h-32' }) => (
  <svg viewBox="0 0 180 180" className={className} fill="none" aria-hidden="true">
    {/* Yuzu Gold Circle Backdrop */}
    <circle cx="96" cy="92" r="56" fill="#F2B705" stroke="#18181B" strokeWidth="3.5" />
    {/* Japanese Clouds */}
    <path d="M132 54 Q142 44 154 54 Q164 54 164 64 H126 Q124 54 132 54 Z" fill="#FFFDF8" stroke="#18181B" strokeWidth="2" />
    <path d="M24 138 Q34 128 46 138 Q56 138 56 148 H18 Q16 138 24 138 Z" fill="#FFFDF8" stroke="#18181B" strokeWidth="2" />

    {/* Dorsal Spikes */}
    <path d="M114 44 L128 38 L122 56 L138 54 L128 70 L144 74 L132 88" fill="#D93829" stroke="#18181B" strokeWidth="2.8" strokeLinejoin="round" />

    {/* Kaiju Body & Tail */}
    <path
      d="M72 146 C64 122 72 96 96 92 C118 88 134 104 132 132 L146 126 C148 138 136 148 118 148 H72 Z"
      fill="#3F4E5A"
      stroke="#18181B"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Belly */}
    <path d="M84 114 C84 128 88 142 96 146 H110 C112 132 110 116 102 110 Z" fill="#E4DEC9" stroke="#18181B" strokeWidth="2.5" />

    {/* Kaiju Head */}
    <path
      d="M52 68 C50 48 72 38 96 42 C116 46 124 64 118 82 C112 96 86 98 66 90 L52 84 Z"
      fill="#3F4E5A"
      stroke="#18181B"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Eye */}
    <circle cx="84" cy="58" r="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
    <circle cx="82" cy="58" r="3.5" fill="#D93829" />
    <circle cx="81" cy="56.5" r="1.2" fill="#FFFFFF" />
    {/* Open Mouth + Teeth */}
    <path d="M54 78 L78 82 L64 92 Z" fill="#991B1B" stroke="#18181B" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M58 79 L60 83 L63 79 M66 80 L68 84 L71 81" fill="#FFFFFF" />

    {/* Fire Breath */}
    <path
      d="M60 84 C42 84 26 98 16 122 C28 118 36 122 34 134 C48 124 58 110 66 92 Z"
      fill="#F2B705"
      stroke="#D93829"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M56 88 C44 92 34 104 28 118 C38 112 46 104 58 92 Z"
      fill="#FFFDF8"
    />

    {/* Red Rope Collar & Gold Bell */}
    <path d="M74 92 Q96 104 118 90" stroke="#D93829" strokeWidth="6" strokeLinecap="round" />
    <circle cx="94" cy="104" r="7.5" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />

    {/* Claws */}
    <path d="M72 114 L60 116 L66 124" fill="#3F4E5A" stroke="#18181B" strokeWidth="2.8" strokeLinejoin="round" />
  </svg>
);

/**
 * Compact Neko & Kaiju Icons for headers, badges, and buttons across the app
 */
export const NekoMiniIcon: React.FC<MascotProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <circle cx="32" cy="32" r="28" fill="#2A7B7B" stroke="#18181B" strokeWidth="3" />
    <path d="M16 28 L14 14 L24 22 H40 L50 14 L48 28 C52 36 48 48 32 48 C16 48 12 36 16 28 Z" fill="#FFFDF8" stroke="#18181B" strokeWidth="3" />
    <path d="M16 26 C18 16 46 16 48 26 Z" fill="#D93829" stroke="#18181B" strokeWidth="2.5" />
    <path d="M26 16 L22 8 L32 14 L42 8 L38 16 Z" fill="#F2B705" stroke="#18181B" strokeWidth="2" />
    <path d="M22 35 Q25 31 28 35 M36 35 Q39 31 42 35" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="32" cy="46" r="4" fill="#F2B705" stroke="#18181B" strokeWidth="2" />
  </svg>
);

export const KaijuMiniIcon: React.FC<MascotProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <circle cx="32" cy="32" r="28" fill="#F2B705" stroke="#18181B" strokeWidth="3" />
    <path d="M38 14 L48 12 L44 22 L52 24 L44 32" fill="#D93829" stroke="#18181B" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M16 32 C16 20 26 16 38 20 C46 24 48 36 42 46 H22 L16 38 Z" fill="#3F4E5A" stroke="#18181B" strokeWidth="3" />
    <circle cx="28" cy="27" r="3.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.8" />
    <circle cx="27" cy="27" r="1.5" fill="#D93829" />
    <path d="M16 36 L8 42 L14 44 L10 50 L20 42 Z" fill="#D93829" stroke="#18181B" strokeWidth="1.8" />
  </svg>
);

/**
 * Legacy-compatible exports mapped to our upgraded Neko & Kaiju mascots
 */
export const NekoKaijuMascot = NekoSamuraiMascot;

export const RamenRiderMascot: React.FC<MascotProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden="true">
    <path d="M12 48 H44 M8 66 H34 M16 84 H40" stroke="#F2B705" strokeWidth="4" strokeLinecap="round" />
    <path d="M88 58 Q128 48 148 64 Q124 76 92 72 Z" fill="#D93829" stroke="#18181B" strokeWidth="3" />
    <circle cx="82" cy="52" r="24" fill="#1E3A5F" stroke="#18181B" strokeWidth="3.5" />
    <ellipse cx="72" cy="50" rx="8" ry="10" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
    <ellipse cx="90" cy="50" rx="8" ry="10" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
    <path d="M74 30 L64 14 M90 30 L100 14" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="64" y="76" width="36" height="36" rx="10" fill="#3B7A57" stroke="#18181B" strokeWidth="3.5" />
    <circle cx="82" cy="128" r="20" fill="#18181B" stroke="#18181B" strokeWidth="3" />
    <circle cx="82" cy="128" r="9" fill="#F6EFE2" />
    <path d="M26 92 H68 C68 112 58 118 47 118 C36 118 26 112 26 92 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
    <path d="M26 96 H68" stroke="#D93829" strokeWidth="4" />
    <path d="M36 86 Q40 76 36 70 M48 86 Q52 76 48 70 M58 86 Q62 76 58 70" stroke="#F27D72" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const DarumaStreakMascot = KaijuGodzillaMascot;

export const SkateGeishaMascot: React.FC<MascotProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden="true">
    <circle cx="80" cy="62" r="40" fill="#D93829" stroke="#18181B" strokeWidth="3" />
    <path d="M18 142 L62 96 L80 112 L98 96 L142 142 Z" fill="#1E3A5F" stroke="#18181B" strokeWidth="3" strokeLinejoin="round" />
    <rect x="34" y="110" width="92" height="16" rx="8" transform="rotate(-12 80 118)" fill="#F2B705" stroke="#18181B" strokeWidth="3" />
    <circle cx="52" cy="130" r="6" fill="#F27D72" stroke="#18181B" strokeWidth="2.5" />
    <circle cx="110" cy="118" r="6" fill="#F27D72" stroke="#18181B" strokeWidth="2.5" />
    <path d="M62 72 Q80 68 98 86 L90 108 L56 102 Z" fill="#F2B705" stroke="#18181B" strokeWidth="3" />
    <circle cx="76" cy="54" r="14" fill="#FFFDF8" stroke="#18181B" strokeWidth="3" />
    <circle cx="76" cy="38" r="8" fill="#18181B" />
    <path d="M64 34 L90 42" stroke="#D93829" strokeWidth="3" strokeLinecap="round" />
    <path d="M40 62 L58 70 L50 84 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
  </svg>
);

export const TakoyakiOctopusMascot: React.FC<MascotProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden="true">
    <circle cx="80" cy="80" r="62" fill="#1E3A5F" stroke="#18181B" strokeWidth="3.5" />
    <circle cx="80" cy="70" r="32" fill="#D93829" stroke="#18181B" strokeWidth="3.5" />
    <path d="M49 58 Q80 48 111 58 L109 67 Q80 57 51 67 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
    <circle cx="68" cy="73" r="6" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
    <circle cx="92" cy="73" r="6" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
    <circle cx="69" cy="73" r="2.5" fill="#18181B" />
    <circle cx="93" cy="73" r="2.5" fill="#18181B" />
    <circle cx="80" cy="86" r="5" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
    <path d="M54 92 Q40 116 58 122 Q68 110 70 100" fill="#D93829" stroke="#18181B" strokeWidth="3" strokeLinejoin="round" />
    <path d="M72 100 Q72 124 84 124 Q90 112 88 100" fill="#D93829" stroke="#18181B" strokeWidth="3" strokeLinejoin="round" />
    <path d="M90 100 Q98 122 112 118 Q114 104 104 92" fill="#D93829" stroke="#18181B" strokeWidth="3" strokeLinejoin="round" />
    <circle cx="118" cy="90" r="10" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
    <path d="M112 86 Q118 82 124 86" stroke="#18181B" strokeWidth="2" />
  </svg>
);

import React from 'react';

interface MascotProps {
  className?: string;
}

/**
 * 1. Neko-Kaiju Rider: Maneki-neko riding a chibi Kaiju in front of rising sun & Torii gate
 */
export const NekoKaijuMascot: React.FC<MascotProps> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden="true">
    {/* Rising Sun */}
    <circle cx="84" cy="64" r="44" fill="#D93829" stroke="#18181B" strokeWidth="3" />
    {/* Torii Gate silhouette left */}
    <path d="M12 108 H44 M16 116 H40 M20 108 V142 M36 108 V142" stroke="#18181B" strokeWidth="4" strokeLinecap="round" />
    <path d="M10 104 Q28 110 46 104" stroke="#D93829" strokeWidth="4" strokeLinecap="round" />
    {/* Kaiju Chibi Body */}
    <path
      d="M52 136 C48 112 62 92 86 92 C110 92 126 106 124 128 L138 122 C142 132 132 142 114 142 H58 Z"
      fill="#3B7A57"
      stroke="#18181B"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Kaiju Dorsal Spikes */}
    <path d="M112 96 L122 88 L120 102 M122 108 L134 104 L126 116" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" strokeLinejoin="round" />
    {/* Kaiju Head */}
    <circle cx="64" cy="96" r="20" fill="#3B7A57" stroke="#18181B" strokeWidth="3.5" />
    <circle cx="56" cy="92" r="4.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
    <circle cx="55" cy="92" r="2" fill="#D93829" />
    <path d="M46 104 Q56 110 68 104" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
    {/* Red Scarf */}
    <path d="M74 74 Q106 72 132 58 Q120 82 94 84 Z" fill="#D93829" stroke="#18181B" strokeWidth="2.5" />
    {/* Maneki-Neko Rider */}
    <path d="M74 52 L70 36 L84 46 H98 L112 36 L108 52 C114 60 112 76 91 76 C70 76 68 60 74 52 Z" fill="#FFFDF8" stroke="#18181B" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Cat Ears inner */}
    <path d="M75 48 L74 41 L81 46" fill="#F27D72" />
    <path d="M107 48 L108 41 L101 46" fill="#F27D72" />
    {/* Cat Face & Bell */}
    <circle cx="83" cy="59" r="2.5" fill="#18181B" />
    <circle cx="99" cy="59" r="2.5" fill="#18181B" />
    <path d="M88 64 Q91 67 94 64" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
    <circle cx="91" cy="75" r="5" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
    {/* Raised Paw */}
    <circle cx="114" cy="56" r="6" fill="#FFFDF8" stroke="#18181B" strokeWidth="3" />
    {/* Hanko Stamp */}
    <rect x="124" y="14" width="22" height="22" rx="3" fill="#FFFDF8" stroke="#D93829" strokeWidth="2.5" />
    <text x="135" y="29" textAnchor="middle" fill="#D93829" fontSize="11" fontWeight="900">勝</text>
  </svg>
);

/**
 * 2. Ramen Rider: Tokusatsu retro rider carrying a steaming bowl of ramen
 */
export const RamenRiderMascot: React.FC<MascotProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden="true">
    {/* Speed Lines */}
    <path d="M12 48 H44 M8 66 H34 M16 84 H40" stroke="#F2B705" strokeWidth="4" strokeLinecap="round" />
    {/* Flowing Scarf */}
    <path d="M88 58 Q128 48 148 64 Q124 76 92 72 Z" fill="#D93829" stroke="#18181B" strokeWidth="3" />
    {/* Rider Helmet */}
    <circle cx="82" cy="52" r="24" fill="#1E3A5F" stroke="#18181B" strokeWidth="3.5" />
    {/* Bug Eyes */}
    <ellipse cx="72" cy="50" rx="8" ry="10" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
    <ellipse cx="90" cy="50" rx="8" ry="10" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
    {/* Antennae */}
    <path d="M74 30 L64 14 M90 30 L100 14" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />
    {/* Body & Wheel */}
    <rect x="64" y="76" width="36" height="36" rx="10" fill="#3B7A57" stroke="#18181B" strokeWidth="3.5" />
    <circle cx="82" cy="128" r="20" fill="#18181B" stroke="#18181B" strokeWidth="3" />
    <circle cx="82" cy="128" r="9" fill="#F6EFE2" />
    {/* Ramen Bowl */}
    <path d="M26 92 H68 C68 112 58 118 47 118 C36 118 26 112 26 92 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
    <path d="M26 96 H68" stroke="#D93829" strokeWidth="4" />
    <path d="M36 86 Q40 76 36 70 M48 86 Q52 76 48 70 M58 86 Q62 76 58 70" stroke="#F27D72" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

/**
 * 3. Daruma & Lucky Cat "Win Streak"
 */
export const DarumaStreakMascot: React.FC<MascotProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden="true">
    {/* Win Streak Banner */}
    <path d="M22 24 H138 L130 46 H30 Z" fill="#F2B705" stroke="#18181B" strokeWidth="3" strokeLinejoin="round" />
    <text x="80" y="39" textAnchor="middle" fill="#18181B" fontSize="12" fontWeight="900">WIN STREAK</text>
    {/* Daruma Body */}
    <ellipse cx="80" cy="108" rx="44" ry="40" fill="#D93829" stroke="#18181B" strokeWidth="3.5" />
    {/* Daruma Face */}
    <ellipse cx="80" cy="94" rx="28" ry="20" fill="#F6EFE2" stroke="#18181B" strokeWidth="3" />
    <circle cx="68" cy="92" r="5" fill="#18181B" />
    <circle cx="92" cy="92" r="5" fill="#18181B" />
    <path d="M62 84 Q68 80 74 84 M86 84 Q92 80 98 84" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
    <path d="M72 104 Q80 100 88 104" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
    {/* Gold Kanji 福 */}
    <text x="80" y="136" textAnchor="middle" fill="#F2B705" fontSize="18" fontWeight="900">福</text>
    {/* Mini Lucky Cat peeking on top */}
    <path d="M62 66 L58 52 L70 60 H90 L102 52 L98 66 C100 72 94 76 80 76 C66 76 60 72 62 66 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
    <circle cx="73" cy="67" r="2" fill="#18181B" />
    <circle cx="87" cy="67" r="2" fill="#18181B" />
  </svg>
);

/**
 * 4. Ukiyo-e Skate Geisha & Kabuki Samurai
 */
export const SkateGeishaMascot: React.FC<MascotProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden="true">
    {/* Rising Sun & Mt Fuji */}
    <circle cx="80" cy="62" r="40" fill="#D93829" stroke="#18181B" strokeWidth="3" />
    <path d="M18 142 L62 96 L80 112 L98 96 L142 142 Z" fill="#1E3A5F" stroke="#18181B" strokeWidth="3" strokeLinejoin="round" />
    {/* Skateboard */}
    <rect x="34" y="110" width="92" height="16" rx="8" transform="rotate(-12 80 118)" fill="#F2B705" stroke="#18181B" strokeWidth="3" />
    <circle cx="52" cy="130" r="6" fill="#F27D72" stroke="#18181B" strokeWidth="2.5" />
    <circle cx="110" cy="118" r="6" fill="#F27D72" stroke="#18181B" strokeWidth="2.5" />
    {/* Geisha Figure */}
    <path d="M62 72 Q80 68 98 86 L90 108 L56 102 Z" fill="#F2B705" stroke="#18181B" strokeWidth="3" />
    <circle cx="76" cy="54" r="14" fill="#FFFDF8" stroke="#18181B" strokeWidth="3" />
    {/* Hair Bun & Kanzashi */}
    <circle cx="76" cy="38" r="8" fill="#18181B" />
    <path d="M64 34 L90 42" stroke="#D93829" strokeWidth="3" strokeLinecap="round" />
    {/* Fan */}
    <path d="M40 62 L58 70 L50 84 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
  </svg>
);

/**
 * 5. Osaka Takoyaki Octopus
 */
export const TakoyakiOctopusMascot: React.FC<MascotProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden="true">
    {/* Circle Badge */}
    <circle cx="80" cy="80" r="62" fill="#1E3A5F" stroke="#18181B" strokeWidth="3.5" />
    {/* Octopus Head */}
    <circle cx="80" cy="70" r="32" fill="#D93829" stroke="#18181B" strokeWidth="3.5" />
    {/* Hachimaki Headband */}
    <path d="M49 58 Q80 48 111 58 L109 67 Q80 57 51 67 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
    {/* Eyes */}
    <circle cx="68" cy="73" r="6" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
    <circle cx="92" cy="73" r="6" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
    <circle cx="69" cy="73" r="2.5" fill="#18181B" />
    <circle cx="93" cy="73" r="2.5" fill="#18181B" />
    {/* Mouth */}
    <circle cx="80" cy="86" r="5" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
    {/* Tentacles */}
    <path d="M54 92 Q40 116 58 122 Q68 110 70 100" fill="#D93829" stroke="#18181B" strokeWidth="3" strokeLinejoin="round" />
    <path d="M72 100 Q72 124 84 124 Q90 112 88 100" fill="#D93829" stroke="#18181B" strokeWidth="3" strokeLinejoin="round" />
    <path d="M90 100 Q98 122 112 118 Q114 104 104 92" fill="#D93829" stroke="#18181B" strokeWidth="3" strokeLinejoin="round" />
    {/* Takoyaki Ball */}
    <circle cx="118" cy="90" r="10" fill="#F2B705" stroke="#18181B" strokeWidth="2.5" />
    <path d="M112 86 Q118 82 124 86" stroke="#18181B" strokeWidth="2" />
  </svg>
);

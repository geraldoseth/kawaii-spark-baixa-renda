import { useEffect, useRef } from "react";

interface CharacterProps {
  hair: string;
  eyes: string;
  outfit: string;
  accessory: string;
  mood: string;
  theme: string;
}

/**
 * CharacterCanvas Component - Premium Version
 * Renders a highly detailed, vibrant Chibi character
 * Design: High-quality, colorful, expressive Kawaii style with rich details
 */

export default function CharacterCanvas({ character }: { character: CharacterProps }) {
  const canvasRef = useRef<HTMLDivElement>(null);

  // Expanded color mappings with more vibrant options
  const colorMap = {
    hair: {
      "pastel-pink": { primary: "#FF69B4", secondary: "#FF1493", accent: "#FFB6D9" },
      lavender: { primary: "#9370DB", secondary: "#8A2BE2", accent: "#E1BEE7" },
      mint: { primary: "#00CED1", secondary: "#00BFFF", accent: "#C8E6C9" },
      peach: { primary: "#FF7F50", secondary: "#FF6347", accent: "#FFCAB0" },
      "sky-blue": { primary: "#00BFFF", secondary: "#1E90FF", accent: "#B3E5FC" },
      cream: { primary: "#FFE4B5", secondary: "#FFDAB9", accent: "#F5E6D3" },
    },
    eyes: {
      "sky-blue": { primary: "#00BFFF", secondary: "#87CEEB", accent: "#B3E5FC" },
      purple: { primary: "#9370DB", secondary: "#BA55D3", accent: "#CE93D8" },
      green: { primary: "#00FF00", secondary: "#32CD32", accent: "#A5D6A7" },
      amber: { primary: "#FFD700", secondary: "#FFA500", accent: "#FFE082" },
      pink: { primary: "#FF69B4", secondary: "#FF1493", accent: "#F8BBD0" },
      mint: { primary: "#00CED1", secondary: "#00BFFF", accent: "#B2DFDB" },
    },
    outfit: {
      "magical-sailor-uniform": { primary: "#FF1493", secondary: "#00BFFF", accent: "#FFD700" },
      "cozy-sweater": { primary: "#9370DB", secondary: "#BA55D3", accent: "#E1BEE7" },
      "fairy-dress": { primary: "#00CED1", secondary: "#00FF7F", accent: "#C8E6C9" },
      "tech-wear": { primary: "#00BFFF", secondary: "#1E90FF", accent: "#B3E5FC" },
      "school-uniform": { primary: "#FF7F50", secondary: "#FF6347", accent: "#FFCAB0" },
      "princess-dress": { primary: "#FF69B4", secondary: "#FFB6D9", accent: "#F8BBD0" },
    },
  };

  const getColors = (
    category: keyof typeof colorMap,
    value: string
  ): { primary: string; secondary: string; accent: string } => {
    const colors = (colorMap[category] as Record<string, any>)[value];
    return colors || { primary: "#FF69B4", secondary: "#FF1493", accent: "#FFB6D9" };
  };

  const hairColors = getColors("hair", character.hair);
  const eyeColors = getColors("eyes", character.eyes);
  const outfitColors = getColors("outfit", character.outfit);

  return (
    <div
      ref={canvasRef}
      className="w-full h-full flex items-center justify-center animate-fade-in"
    >
      <svg
        viewBox="0 0 280 380"
        width="280"
        height="380"
        className="drop-shadow-2xl animate-float"
      >
        <defs>
          {/* Gradients */}
          <radialGradient id="hairGlow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor={hairColors.primary} stopOpacity="0.3" />
            <stop offset="100%" stopColor={hairColors.primary} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={hairColors.primary} />
            <stop offset="50%" stopColor={hairColors.secondary} />
            <stop offset="100%" stopColor={hairColors.primary} />
          </linearGradient>
          <linearGradient id="outfitGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={outfitColors.primary} />
            <stop offset="100%" stopColor={outfitColors.secondary} />
          </linearGradient>
          <linearGradient id="eyeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={eyeColors.primary} />
            <stop offset="100%" stopColor={eyeColors.secondary} />
          </linearGradient>
        </defs>

        {/* Background aura */}
        <circle cx="140" cy="160" r="120" fill="url(#hairGlow)" />

        {/* Head base with stroke */}
        <circle cx="140" cy="110" r="60" fill="#FFE8F0" stroke={hairColors.primary} strokeWidth="3" />

        {/* Hair - voluminous and vibrant */}
        <path
          d="M 80 100 Q 70 30 140 15 Q 210 30 200 100 Q 195 50 140 35 Q 85 50 80 100"
          fill="url(#hairGrad)"
          stroke={hairColors.secondary}
          strokeWidth="2"
        />

        {/* Hair side pieces - long and flowing */}
        <path d="M 80 110 Q 50 130 48 180" fill={hairColors.primary} stroke={hairColors.secondary} strokeWidth="14" strokeLinecap="round" />
        <path d="M 200 110 Q 230 130 232 180" fill={hairColors.primary} stroke={hairColors.secondary} strokeWidth="14" strokeLinecap="round" />

        {/* Hair highlights */}
        <ellipse cx="110" cy="50" rx="15" ry="25" fill="white" opacity="0.4" />
        <ellipse cx="170" cy="50" rx="15" ry="25" fill="white" opacity="0.3" />

        {/* Bunny Ears Accessory */}
        {character.accessory === "bunny-ears" && (
          <>
            <ellipse cx="95" cy="10" rx="14" ry="35" fill={hairColors.primary} stroke={hairColors.secondary} strokeWidth="2" />
            <ellipse cx="185" cy="10" rx="14" ry="35" fill={hairColors.primary} stroke={hairColors.secondary} strokeWidth="2" />
            <ellipse cx="95" cy="15" rx="7" ry="20" fill="#FFCAB0" />
            <ellipse cx="185" cy="15" rx="7" ry="20" fill="#FFCAB0" />
          </>
        )}

        {/* Giant Bow Accessory */}
        {character.accessory === "giant-bow" && (
          <>
            <circle cx="140" cy="20" r="22" fill={hairColors.accent} stroke={hairColors.secondary} strokeWidth="2" />
            <path d="M 118 20 Q 85 0 75 20" fill={hairColors.accent} stroke={hairColors.secondary} strokeWidth="2" />
            <path d="M 162 20 Q 195 0 205 20" fill={hairColors.accent} stroke={hairColors.secondary} strokeWidth="2" />
            <circle cx="140" cy="20" r="10" fill="#FFE082" />
            <circle cx="140" cy="20" r="5" fill="#FFD700" />
          </>
        )}

        {/* Eyes - Large and expressive with stars */}
        <ellipse cx="115" cy="105" rx="18" ry="22" fill="url(#eyeGrad)" stroke={hairColors.secondary} strokeWidth="2" />
        <ellipse cx="165" cy="105" rx="18" ry="22" fill="url(#eyeGrad)" stroke={hairColors.secondary} strokeWidth="2" />

        {/* Eye shine - triple layer sparkle */}
        <circle cx="120" cy="98" r="7" fill="white" />
        <circle cx="123" cy="101" r="3" fill="white" opacity="0.9" />
        <circle cx="170" cy="98" r="7" fill="white" />
        <circle cx="173" cy="101" r="3" fill="white" opacity="0.9" />

        {/* Eye stars (for excited mood) */}
        {character.mood === "excited" && (
          <>
            <polygon points="115,105 118,110 113,110" fill="#FFD700" />
            <polygon points="165,105 168,110 163,110" fill="#FFD700" />
          </>
        )}

        {/* Eyebrows - expressive */}
        <path d="M 100 90 Q 115 82 130 90" stroke={hairColors.secondary} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M 150 90 Q 165 82 180 90" stroke={hairColors.secondary} strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Nose */}
        <line x1="140" y1="110" x2="140" y2="125" stroke={hairColors.accent} strokeWidth="2" opacity="0.6" />

        {/* Mouth - happy and expressive */}
        <path
          d="M 125 135 Q 140 148 155 135"
          stroke={hairColors.primary}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M 128 135 L 128 138" stroke={hairColors.primary} strokeWidth="2" strokeLinecap="round" />
        <path d="M 140 148 L 140 152" stroke={hairColors.primary} strokeWidth="2" strokeLinecap="round" />
        <path d="M 152 135 L 152 138" stroke={hairColors.primary} strokeWidth="2" strokeLinecap="round" />

        {/* Cheeks - rosy and dimensional */}
        <circle cx="75" cy="115" r="12" fill={hairColors.primary} opacity="0.5" />
        <circle cx="205" cy="115" r="12" fill={hairColors.primary} opacity="0.5" />
        <circle cx="75" cy="115" r="6" fill={hairColors.primary} opacity="0.3" />
        <circle cx="205" cy="115" r="6" fill={hairColors.primary} opacity="0.3" />

        {/* Neck */}
        <rect x="125" y="165" width="30" height="15" fill="#FFE8F0" rx="5" />

        {/* Body/Outfit - vibrant and detailed */}
        <rect x="95" y="180" width="90" height="85" rx="15" fill="url(#outfitGrad)" stroke={outfitColors.secondary} strokeWidth="2.5" />

        {/* Outfit pattern - stars */}
        <circle cx="110" cy="200" r="4" fill="#FFD700" opacity="0.8" />
        <circle cx="140" cy="195" r="5" fill="#FFD700" opacity="0.8" />
        <circle cx="170" cy="200" r="4" fill="#FFD700" opacity="0.8" />
        <circle cx="125" cy="225" r="3.5" fill="white" opacity="0.7" />
        <circle cx="155" cy="225" r="3.5" fill="white" opacity="0.7" />

        {/* Outfit stripes */}
        <line x1="100" y1="215" x2="180" y2="215" stroke="white" strokeWidth="2" opacity="0.5" />
        <line x1="100" y1="240" x2="180" y2="240" stroke="white" strokeWidth="2" opacity="0.5" />

        {/* Arms - with pose */}
        <ellipse cx="70" cy="210" rx="16" ry="42" fill="#FFE8F0" stroke="#FFD4E5" strokeWidth="1.5" transform="rotate(-20 70 210)" />
        <ellipse cx="210" cy="210" rx="16" ry="42" fill="#FFE8F0" stroke="#FFD4E5" strokeWidth="1.5" transform="rotate(20 210 210)" />

        {/* Hands */}
        <circle cx="55" cy="255" r="12" fill="#FFE8F0" stroke="#FFD4E5" strokeWidth="1.5" />
        <circle cx="225" cy="255" r="12" fill="#FFE8F0" stroke="#FFD4E5" strokeWidth="1.5" />

        {/* Fingers */}
        <circle cx="50" cy="248" r="2.5" fill="#FFD4E5" opacity="0.8" />
        <circle cx="60" cy="248" r="2.5" fill="#FFD4E5" opacity="0.8" />
        <circle cx="220" cy="248" r="2.5" fill="#FFD4E5" opacity="0.8" />
        <circle cx="230" cy="248" r="2.5" fill="#FFD4E5" opacity="0.8" />

        {/* Peace sign gesture */}
        {character.mood === "cheerful" && (
          <>
            <line x1="55" y1="255" x2="45" y2="235" stroke="#FFE8F0" strokeWidth="3" strokeLinecap="round" />
            <line x1="55" y1="255" x2="65" y2="235" stroke="#FFE8F0" strokeWidth="3" strokeLinecap="round" />
          </>
        )}

        {/* Legs */}
        <rect x="110" y="265" width="16" height="65" rx="8" fill="#FFE8F0" stroke="#FFD4E5" strokeWidth="1.5" />
        <rect x="154" y="265" width="16" height="65" rx="8" fill="#FFE8F0" stroke="#FFD4E5" strokeWidth="1.5" />

        {/* Socks - colorful */}
        <rect x="108" y="320" width="20" height="12" fill={hairColors.secondary} rx="3" />
        <rect x="152" y="320" width="20" height="12" fill={hairColors.secondary} rx="3" />
        <line x1="108" y1="326" x2="128" y2="326" stroke="white" strokeWidth="1" opacity="0.6" />
        <line x1="152" y1="326" x2="172" y2="326" stroke="white" strokeWidth="1" opacity="0.6" />

        {/* Shoes - vibrant and detailed */}
        <ellipse cx="118" cy="345" rx="15" ry="12" fill={hairColors.primary} stroke={hairColors.secondary} strokeWidth="2" />
        <ellipse cx="162" cy="345" rx="15" ry="12" fill={hairColors.primary} stroke={hairColors.secondary} strokeWidth="2" />
        <ellipse cx="118" cy="342" rx="11" ry="7" fill={outfitColors.primary} opacity="0.7" />
        <ellipse cx="162" cy="342" rx="11" ry="7" fill={outfitColors.primary} opacity="0.7" />

        {/* Shoe details */}
        <circle cx="112" cy="348" r="2" fill="white" opacity="0.6" />
        <circle cx="124" cy="348" r="2" fill="white" opacity="0.6" />
        <circle cx="156" cy="348" r="2" fill="white" opacity="0.6" />
        <circle cx="168" cy="348" r="2" fill="white" opacity="0.6" />

        {/* Wand Accessory */}
        {character.accessory === "wand" && (
          <>
            <line x1="220" y1="200" x2="250" y2="160" stroke={hairColors.secondary} strokeWidth="5" strokeLinecap="round" />
            <circle cx="250" cy="160" r="11" fill="#FFE082" stroke="#FFD700" strokeWidth="2" />
            <circle cx="250" cy="160" r="6" fill="#FFD700" />
            <path d="M 244 154 L 256 154 M 250 148 L 250 160 M 246 150 L 254 158 M 254 150 L 246 158" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {/* Mood particles */}
        {character.mood === "cheerful" && (
          <>
            <text x="30" y="70" fontSize="22" fill={hairColors.primary} opacity="0.8">✨</text>
            <text x="240" y="85" fontSize="22" fill={eyeColors.primary} opacity="0.8">✨</text>
            <text x="40" y="200" fontSize="20" fill={hairColors.secondary} opacity="0.7">💫</text>
          </>
        )}

        {character.mood === "excited" && (
          <>
            <text x="25" y="90" fontSize="26" fill={hairColors.primary} opacity="0.9">⭐</text>
            <text x="245" y="100" fontSize="26" fill="#FFE082" opacity="0.9">⭐</text>
          </>
        )}
      </svg>
    </div>
  );
}

import React from 'react';

interface AqenixLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showSubtitle?: boolean;
  theme?: 'dark' | 'light';
  animated?: boolean;
}

export const AqenixLogo: React.FC<AqenixLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  showSubtitle = false,
  theme = 'dark',
  animated = false,
}) => {
  const sizeMap = {
    sm: { icon: 26, font: 'text-base', subFont: 'text-[9px]' },
    md: { icon: 34, font: 'text-xl', subFont: 'text-[10px]' },
    lg: { icon: 46, font: 'text-2xl', subFont: 'text-xs' },
    xl: { icon: 60, font: 'text-4xl', subFont: 'text-sm' },
  };

  const { icon, font, subFont } = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Geometric Futuristic Symbol strictly matching reference logo */}
      <div
        className={`relative flex items-center justify-center shrink-0 transition-transform duration-300 ${
          animated ? 'hover:scale-105' : ''
        }`}
        style={{ width: icon, height: icon }}
      >
        {/* Subtle Ambient Ground Glow */}
        <div
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4/5 h-2 bg-gradient-to-r from-pink-500 via-violet-600 to-cyan-400 blur-sm opacity-70 pointer-events-none"
        />

        {/* SVG Geometric Prism Symbol */}
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full drop-shadow-[0_2px_10px_rgba(79,124,255,0.45)]"
        >
          <defs>
            {/* Outline Gradients */}
            <linearGradient id="apexGrad" x1="0%" y1="100%" x2="50%" y2="0%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="100%" stopColor="#36D9FF" />
            </linearGradient>

            <linearGradient id="rightArmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#36D9FF" />
              <stop offset="35%" stopColor="#4F7CFF" />
              <stop offset="70%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>

            <linearGradient id="leftArmGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>

            <linearGradient id="innerTriGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>

            {/* Hatch Line Patterns for exact linework texture */}
            <pattern
              id="hatchCyan"
              width="5"
              height="5"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="5" stroke="#36D9FF" strokeWidth="1.2" opacity="0.85" />
            </pattern>

            <pattern
              id="hatchBlueViolet"
              width="5"
              height="5"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="5" stroke="#4F7CFF" strokeWidth="1.2" opacity="0.85" />
            </pattern>

            <pattern
              id="hatchMagenta"
              width="5"
              height="5"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="5" stroke="#EC4899" strokeWidth="1.2" opacity="0.85" />
            </pattern>

            <pattern
              id="hatchPurple"
              width="5"
              height="5"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="5" stroke="#A855F7" strokeWidth="1.2" opacity="0.8" />
            </pattern>
          </defs>

          {/* 1. TOP APEX TRIANGLE */}
          <polygon
            points="60,10 77,35 43,35"
            fill="url(#hatchCyan)"
            stroke="url(#apexGrad)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* 2. RIGHT SLANTED STEM */}
          <polygon
            points="46,39 76,39 104,89 82,89 57,48 46,39"
            fill="url(#hatchBlueViolet)"
            stroke="url(#rightArmGrad)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* 3. LEFT SLANTED ARM */}
          <polygon
            points="41,39 16,89 38,89 56,58 41,39"
            fill="url(#hatchMagenta)"
            stroke="url(#leftArmGrad)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* 4. INNER LOWER TRIANGLE */}
          <polygon
            points="60,61 74,80 46,80"
            fill="url(#hatchPurple)"
            stroke="url(#innerTriGrad)"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* 5. GROUND REFLECTION BEAM */}
          <line
            x1="28"
            y1="102"
            x2="92"
            y2="102"
            stroke="url(#innerTriGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.75"
          />
        </svg>
      </div>

      {/* Typography */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={`font-black tracking-wider ${font} ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
              style={{ letterSpacing: '0.06em' }}
            >
              AQENIX
            </span>
            <span className="px-1.5 py-0.5 rounded bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 text-[10px] font-black text-white uppercase tracking-wider shadow-sm">
              AI
            </span>
          </div>

          {showSubtitle && (
            <span
              className={`font-mono uppercase tracking-[0.22em] font-semibold mt-1 ${subFont} ${
                theme === 'dark' ? 'text-cyan-400/90' : 'text-blue-600'
              }`}
            >
              Career Operating System
            </span>
          )}
        </div>
      )}
    </div>
  );
};

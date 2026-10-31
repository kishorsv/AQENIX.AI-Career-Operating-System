import React from 'react';
import { AqenixLogo } from './AqenixLogo';

interface LoadingLogoProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const LoadingLogo: React.FC<LoadingLogoProps> = ({
  label = 'Synchronizing Career Intelligence...',
  size = 'md',
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-5">
      <div className="relative flex items-center justify-center">
        {/* Outer Pulsing Glow */}
        <div className="absolute w-28 h-28 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/30 to-violet-600/20 blur-xl animate-pulse pointer-events-none" />

        {/* Rotating Orbital Tech Ring */}
        <div
          className="absolute w-20 h-20 rounded-full border border-dashed border-cyan-400/40 animate-spin"
          style={{ animationDuration: '8s' }}
        />

        {/* Reverse Rotating Violet Ring */}
        <div
          className="absolute w-24 h-24 rounded-full border border-violet-500/30 border-t-transparent border-l-transparent animate-spin"
          style={{ animationDirection: 'reverse', animationDuration: '5s' }}
        />

        {/* Center Logo */}
        <AqenixLogo size={size} showText={false} animated={true} />
      </div>

      <div className="text-center space-y-1.5">
        <div className="text-sm font-semibold text-white tracking-wide flex items-center justify-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>{label}</span>
        </div>
        <p className="text-[11px] text-neutral-400 font-mono">
          Powered by Gemini AI & High-Dimensional Semantic Vectors
        </p>
      </div>
    </div>
  );
};

'use client';

import React from 'react';
import { SoundEngine } from '../audio/SoundEffectsEngine';

interface BigButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  color?: 'orange' | 'yellow' | 'mint' | 'sky';
  className?: string;
}

export const BigButton: React.FC<BigButtonProps> = ({
  children,
  onClick,
  color = 'orange',
  className = '',
}) => {
  const bgColors = {
    orange: 'bg-elh-orange border-b-8 border-orange-700 text-white',
    yellow: 'bg-elh-yellow border-b-8 border-yellow-600 text-slate-900',
    mint: 'bg-green-500 border-b-8 border-green-700 text-white',
    sky: 'bg-elh-sky border-b-8 border-blue-600 text-white',
  };

  const handleClick = () => {
    SoundEngine.playPop();
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      className={`
        ${bgColors[color]}
        w-full max-w-sm py-5 px-8 
        text-2xl font-black text-center
        rounded-child shadow-xl
        transform transition-all active:translate-y-2 active:border-b-0
        hover:scale-105 animate-bounce-gentle
        cursor-pointer select-none
        ${className}
      `}
    >
      {children}
    </button>
  );
};

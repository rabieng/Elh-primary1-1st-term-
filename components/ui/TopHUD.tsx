'use client';

import React from 'react';

interface TopHUDProps {
  stars?: number;
  coins?: number;
}

export const TopHUD: React.FC<TopHUDProps> = ({ stars = 120, coins = 450 }) => {
  return (
    <header className="w-full px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md rounded-b-3xl shadow-md border-b-4 border-lh-sky">
      {/* النجوم */}
      <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full border-2 border-yellow-400">
        <span className="text-3xl animate-spin-slow">🌟</span>
        <span className="text-2xl font-black text-yellow-800">{stars}</span>
      </div>

      {/* العنوان المركز */}
      <div className="hidden md:block text-xl font-bold text-lh-sky tracking-wide">
        ELH WORLD 🌈
      </div>

      {/* العملات */}
      <div className="flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full border-2 border-orange-400">
        <span className="text-3xl">🪙</span>
        <span className="text-2xl font-black text-orange-800">{coins}</span>
      </div>
    </header>
  );
};

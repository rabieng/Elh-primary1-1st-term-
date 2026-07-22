'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function WorldMapPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#3ABEF9] via-sky-200 to-[#E0F4FF] flex flex-col justify-between p-6 select-none">
      <header className="w-full px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md rounded-2xl shadow-md">
        <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full border-2 border-yellow-400 font-bold">
          🌟 120
        </div>
        <div className="text-xl font-bold text-[#3ABEF9]">ELH WORLD 🌈</div>
        <div className="flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full border-2 border-orange-400 font-bold">
          🪙 450
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center gap-8 my-8">
        <h2 className="text-3xl font-black text-white drop-shadow-lg bg-[#FF7D29] px-6 py-2 rounded-full border-4 border-white">
          🗺️ Choose Your Island!
        </h2>

        <div
          onClick={() => router.push('/unit/1')}
          className="w-64 h-64 rounded-3xl p-6 flex flex-col items-center justify-between bg-gradient-to-br from-orange-400 to-yellow-400 border-8 border-white shadow-2xl cursor-pointer hover:scale-105 active:scale-95 transition-all"
        >
          <span className="text-6xl">🌴</span>
          <div className="text-center bg-white/90 px-4 py-2 rounded-2xl w-full">
            <span className="block font-black text-slate-800 text-lg">Unit 1: Hello!</span>
            <span className="text-xs font-bold text-[#3ABEF9]">✨ TAP TO PLAY</span>
          </div>
        </div>
      </main>
    </div>
  );
}

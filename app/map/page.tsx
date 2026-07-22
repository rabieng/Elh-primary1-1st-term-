'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TopHUD } from '@/components/ui/TopHUD';
import { FloatingJoe } from '@/components/ai/FloatingJoe';
import { SoundEngine } from '@/components/audio/SoundEffectsEngine';

interface Unit {
  id: number;
  title: string;
  icon: string;
  unlocked: boolean;
  color: string;
}

export default function WorldMapPage() {
  const router = useRouter();
  const [stars, setStars] = useState(120);
  const [coins, setCoins] = useState(450);

  const units: Unit[] = [
    { id: 1, title: 'Unit 1: Hello Adventure!', icon: '🌴', unlocked: true, color: 'from-orange-400 to-yellow-400' },
    { id: 2, title: 'Unit 2: My Family', icon: '🏰', unlocked: false, color: 'from-blue-400 to-indigo-400' },
    { id: 3, title: 'Unit 3: My School', icon: '🚀', unlocked: false, color: 'from-green-400 to-emerald-400' },
  ];

  const handleUnitClick = (unit: Unit) => {
    if (!unit.unlocked) {
      SoundEngine.playPop();
      alert('🔒 Complete Unit 1 first to unlock!');
      return;
    }
    SoundEngine.playSuccess();
    // الانتقال لمسار المراحل الـ 11 للوحدة
    router.push(`/unit/${unit.id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-lh-sky via-sky-200 to-lh-bg flex flex-col justify-between relative overflow-hidden select-none">
      {/* الشريط العلوي */}
      <TopHUD stars={stars} coins={coins} />

      {/* عالم المغامرة / الجزر */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 gap-8 z-10">
        <h2 className="text-3xl font-black text-white drop-shadow-lg bg-elh-orange px-6 py-2 rounded-full border-4 border-white animate-bounce-gentle">
          🗺️ Choose Your Adventure!
        </h2>

        <div className="flex flex-col md:flex-row gap-8 items-center justify-center w-full max-w-4xl">
          {units.map((unit) => (
            <div
              key={unit.id}
              onClick={() => handleUnitClick(unit)}
              className={`
                w-64 h-64 rounded-child p-6 flex flex-col items-center justify-between
                bg-gradient-to-br ${unit.color} border-8 border-white shadow-2xl
                transform transition-all cursor-pointer relative
                ${unit.unlocked ? 'hover:scale-110 active:scale-95' : 'opacity-70 grayscale'}
              `}
            >
              {/* أيقونة القفل للوحدات المغلقة */}
              {!unit.unlocked && (
                <div className="absolute top-3 right-3 text-3xl">🔒</div>
              )}

              <span className="text-6xl animate-pulse">{unit.icon}</span>

              <div className="text-center bg-white/90 px-4 py-2 rounded-2xl w-full border-2 border-slate-200">
                <span className="block font-black text-slate-800 text-lg">
                  {unit.title}
                </span>
                <span className="text-xs font-bold text-elh-sky">
                  {unit.unlocked ? '✨ TAP TO PLAY!' : 'LOCKED'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* المساعد الذكي العائم Joe */}
      <FloatingJoe />
    </div>
  );
}

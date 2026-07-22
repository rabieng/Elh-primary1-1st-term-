'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BigButton } from '@/components/ui/BigButton';

export default function OnboardingPage() {
  const router = useRouter();
  const [selectedHero, setSelectedHero] = useState<'adam' | 'leo'>('adam');

  const handleStart = () => {
    // الانتقال لخريطة العالم المباشرة
    router.push('/map');
  };

  return (
    <main className="min-h-screen bg-elh-bg flex flex-col items-center justify-center p-6 text-center select-none">
      <h1 className="text-4xl md:text-5xl font-black text-lh-sky mb-6 drop-shadow-md">
        ✨ Welcome to ELH World! ✨
      </h1>

      {/* اختيار الأفتار */}
      <div className="flex gap-6 mb-8">
        {/* Adam */}
        <div 
          onClick={() => setSelectedHero('adam')}
          className={`p-4 rounded-child border-8 cursor-pointer transition-all ${
            selectedHero === 'adam' ? 'border-elh-orange bg-white scale-105 shadow-2xl' : 'border-transparent opacity-70'
          }`}
        >
          <img src="/images/adam.png" alt="Adam" className="w-36 h-36 object-contain" />
          <span className="block text-xl font-bold mt-2">Adam 🧑‍🦱</span>
        </div>

        {/* Leo */}
        <div 
          onClick={() => setSelectedHero('leo')}
          className={`p-4 rounded-child border-8 cursor-pointer transition-all ${
            selectedHero === 'leo' ? 'border-elh-orange bg-white scale-105 shadow-2xl' : 'border-transparent opacity-70'
          }`}
        >
          <img src="/images/leo.png" alt="Leo" className="w-36 h-36 object-contain" />
          <span className="block text-xl font-bold mt-2">Leo 🐼</span>
        </div>
      </div>

      {/* زر البدء الضخم */}
      <BigButton onClick={handleStart} color="mint">
        🚀 START ADVENTURE!
      </BigButton>
    </main>
  );
}

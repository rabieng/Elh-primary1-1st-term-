'use client';

import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { TopHUD } from '@/components/ui/TopHUD';
import { BigButton } from '@/components/ui/BigButton';
import { PhonicsLab } from '@/components/learning/PhonicsLab';
import { FloatingJoe } from '@/components/ai/FloatingJoe';

// قائمة المراحل الـ 11 بالترتيب التربوي المعتمد
const STAGES = [
  { id: 1, name: 'Goal 🎯', icon: '🎯', desc: 'Unit Objectives' },
  { id: 2, name: 'Story 📖', icon: '📖', desc: 'Adam & Leo Adventure' },
  { id: 3, name: 'Adventure 🧭', icon: '🧭', desc: 'Interactive Scene' },
  { id: 4, name: 'Game 🎮', icon: '🎮', desc: 'Vocabulary Game' },
  { id: 5, name: 'Practice ✏️', icon: '✏️', desc: 'Guided Exercise' },
  { id: 6, name: 'Song 🎵', icon: '🎵', desc: 'Bella Phonics Song' },
  { id: 7, name: 'Phonics 🎙️', icon: '🎙️', desc: 'Phonics Lab Engine' },
  { id: 8, name: 'Challenge 🏆', icon: '🏆', desc: 'Pinky Challenge' },
  { id: 9, name: 'Assessment 🧐', icon: '🧐', desc: 'Quick Quiz' },
  { id: 10, name: 'AI Analysis 🤖', icon: '🤖', desc: 'Joe Speech Check' },
  { id: 11, name: 'Personal Rec. 💡', icon: '💡', desc: 'Tailored Practice' },
];

export default function UnitPathwayPage() {
  const router = useRouter();
  const params = useParams();
  const unitId = params.id;

  // افتراضياً يمارس الطفل المرحلة 7 (Phonics Lab)
  const [activeStage, setActiveStage] = useState<number>(7);

  return (
    <div className="min-h-screen bg-lh-bg flex flex-col justify-between select-none">
      <TopHUD stars={150} coins={500} />

      {/* شريط المسار التنقلي العلوي للمراحل الـ 11 */}
      <div className="bg-white/80 backdrop-blur border-b-4 border-lh-sky py-3 px-4 overflow-x-auto">
        <div className="flex gap-3 min-w-max justify-center items-center">
          {STAGES.map((stage) => {
            const isActive = stage.id === activeStage;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStage(stage.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-black text-sm transition-all transform ${
                  isActive
                    ? 'bg-lh-orange text-white scale-110 shadow-lg border-2 border-white animate-pulse'
                    : 'bg-sky-100 text-sky-800 hover:bg-sky-200'
                }`}
              >
                <span>{stage.icon}</span>
                <span>{stage.id}. {stage.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* منطقة عرض المرحلة النشطة */}
      <main className="flex-1 p-6 flex items-center justify-center">
        {activeStage === 7 ? (
          <PhonicsLab
            targetWord="HELLO"
            targetPhonics="/h/ /e/ /l/ /o/"
            onSuccess={() => {
              // الانتقال للمرحلة التالية تلقائياً عند النجاح
              if (activeStage < 11) setActiveStage(activeStage + 1);
            }}
          />
        ) : (
          <div className="bg-white p-8 rounded-child border-8 border-lh-sky text-center max-w-lg shadow-2xl">
            <span className="text-6xl mb-4 block">
              {STAGES.find((s) => s.id === activeStage)?.icon}
            </span>
            <h2 className="text-3xl font-black text-slate-800 mb-2">
              Stage {activeStage}: {STAGES.find((s) => s.id === activeStage)?.name}
            </h2>
            <p className="text-gray-600 font-bold mb-6">
              {STAGES.find((s) => s.id === activeStage)?.desc}
            </p>
            <BigButton onClick={() => setActiveStage(7)} color="yellow">
              🎙️ Go to Phonics Lab!
            </BigButton>
          </div>
        )}
      </main>

      <FloatingJoe />
    </div>
  );
}

'use client';

import React, { useState } from 'react';

export const FloatingJoe: React.FC = () => {
  const [speech, setSpeech] = useState<string | null>("Hello! Click me if you need help! 🤖");

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* الفقاعة الكلامية لـ Joe */}
      {speech && (
        <div className="bg-white border-4 border-elh-sky p-4 rounded-3xl rounded-br-none shadow-2xl max-w-xs animate-pop">
          <p className="text-lg font-bold text-slate-800">{speech}</p>
        </div>
      )}

      {/* زر Joe العائم */}
      <button
        onClick={() => setSpeech("Let's play together! Tap any island to start! 🚀")}
        className="w-24 h-24 rounded-full bg-elh-sky border-4 border-white shadow-2xl overflow-hidden hover:scale-110 active:scale-95 transition-all"
      >
        <img
          src="/images/joe_avatar.png" 
          alt="Joe AI Assistant" 
          className="w-full h-full object-cover"
        />
      </button>
    </div>
  );
};

'use client';

import React, { useState } from 'react';
import { SoundEngine } from '../audio/SoundEffectsEngine';

interface VocabGameProps {
  onSuccess: () => void;
}

export const VocabGame: React.FC<VocabGameProps> = ({ onSuccess }) => {
  const [selectedWord, setSelectedWord] = useState<string | null>(null);

  const cards = [
    { id: 'hello', label: 'Hello 👋', image: '/images/hello_card.png' },
    { id: 'bye', label: 'Goodbye 👋', image: '/images/bye_card.png' },
  ];

  const handleSelect = (id: string) => {
    SoundEngine.playPop();
    setSelectedWord(id);

    if (id === 'hello') {
      SoundEngine.playSuccess();
      setTimeout(() => {
        onSuccess();
      }, 1500);
    } else {
      setTimeout(() => setSelectedWord(null), 1000);
    }
  };

  return (
    <div className="bg-white p-8 rounded-child border-8 border-elh-yellow shadow-2xl max-w-xl w-full text-center">
      <h3 className="text-3xl font-black text-slate-800 mb-6">
        🎮 Tap the card that says "HELLO"!
      </h3>

      <div className="grid grid-cols-2 gap-6">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleSelect(card.id)}
            className={`p-6 rounded-3xl border-8 font-black text-2xl transition-all transform hover:scale-105 active:scale-95 ${
              selectedWord === card.id
                ? card.id === 'hello'
                  ? 'bg-green-100 border-green-500 text-green-800 scale-105'
                  : 'bg-red-100 border-red-500 text-red-800'
                : 'bg-sky-50 border-lh-sky text-slate-800'
            }`}
          >
            <span className="block text-4xl mb-2">{card.label.split(' ')[1]}</span>
            <span>{card.label.split(' ')[0]}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

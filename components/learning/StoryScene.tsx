'use client';

import React, { useState } from 'react';
import { SoundEngine } from '../audio/SoundEffectsEngine';
import { BigButton } from '../ui/BigButton';

interface StorySceneProps {
  onComplete: () => void;
}

export const StoryScene: React.FC<StorySceneProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const storySteps = [
    {
      speaker: 'Adam 🧑‍🦱',
      text: "Hello! I am Adam. What's your name?",
      image: '/images/adam.png',
      bgColor: 'bg-orange-100',
    },
    {
      speaker: 'Leo 🐼',
      text: "Hello Adam! I am Leo!",
      image: '/images/leo.png',
      bgColor: 'bg-blue-100',
    },
    {
      speaker: 'Joe 🤖',
      text: "Great job friends! Let's say HELLO together!",
      image: '/images/joe_avatar.png',
      bgColor: 'bg-yellow-100',
    },
  ];

  const handleNext = () => {
    SoundEngine.playPop();
    if (step < storySteps.length - 1) {
      setStep(step + 1);
    } else {
      SoundEngine.playSuccess();
      onComplete();
    }
  };

  const current = storySteps[step];

  return (
    <div className={`p-8 rounded-child border-8 border-lh-sky shadow-2xl max-w-lg w-full text-center ${current.bgColor} transition-all`}>
      <div className="w-48 h-48 mx-auto mb-4 relative flex items-center justify-center">
        <img src={current.image} alt={current.speaker} className="w-full h-full object-contain animate-bounce-gentle" />
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-md border-4 border-lh-sky mb-6">
        <span className="block font-black text-lh-sky text-sm mb-1">{current.speaker}</span>
        <p className="text-2xl font-black text-slate-800">{current.text}</p>
      </div>

      <BigButton onClick={handleNext} color="mint">
        {step < storySteps.length - 1 ? '➡️ Next Scene' : '🎉 Continue!'}
      </BigButton>
    </div>
  );
};

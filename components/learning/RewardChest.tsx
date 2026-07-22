'use client';

import React, { useState } from 'react';
import { SoundEngine } from '../audio/SoundEffectsEngine';
import { BigButton } from '../ui/BigButton';
import { addRewards } from '@/lib/services/progress';

interface RewardChestProps {
  childId?: string;
  onContinue: () => void;
}

export const RewardChest: React.FC<RewardChestProps> = ({ childId = 'child_demo', onContinue }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenChest = async () => {
    SoundEngine.playSuccess();
    SoundEngine.playCheer();
    setIsOpen(true);

    // إضافة النجوم والعملات في Firestore
    await addRewards(childId, 50, 100);
  };

  return (
    <div className="bg-white p-8 rounded-child border-8 border-lh-orange shadow-2xl max-w-lg w-full text-center flex flex-col items-center">
      <div className="flex items-center gap-2 mb-4 bg-orange-100 px-4 py-2 rounded-full border-2 border-lh-orange">
        <span className="text-3xl">🐰</span>
        <span className="font-extrabold text-lh-orange">PINKY'S TREASURE CHEST!</span>
      </div>

      {!isOpen ? (
        <div className="my-6 cursor-pointer transform hover:scale-110 transition-all" onClick={handleOpenChest}>
          <span className="text-8xl block animate-bounce-gentle">🎁</span>
          <span className="text-lg font-black text-lh-sky mt-2 block">TAP TO OPEN!</span>
        </div>
      ) : (
        <div className="my-6 animate-pop">
          <span className="text-8xl block">💎✨</span>
          <h3 className="text-3xl font-black text-green-600 mt-2">+50 Stars! +100 Coins!</h3>
        </div>
      )}

      {isOpen && (
        <BigButton onClick={onContinue} color="mint">
          ➡️ Next Stage!
        </BigButton>
      )}
    </div>
  );
};

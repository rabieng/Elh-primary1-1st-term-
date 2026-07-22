'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function UnitPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-sky-100 p-6 flex flex-col items-center justify-center text-center">
      <div className="bg-white p-8 rounded-3xl border-8 border-sky-400 shadow-2xl max-w-md w-full">
        <span className="text-6xl mb-4 block">🎯</span>
        <h1 className="text-3xl font-black text-slate-800 mb-2">Unit 1: Hello Adventure!</h1>
        <p className="text-gray-600 font-bold mb-6">Learn how to say HELLO with Adam & Leo!</p>
        <button
          onClick={() => router.push('/map')}
          className="w-full py-4 bg-orange-500 text-white text-xl font-black rounded-2xl border-b-4 border-orange-700 active:translate-y-1 cursor-pointer"
        >
          🔙 Back to Map
        </button>
      </div>
    </div>
  );
}
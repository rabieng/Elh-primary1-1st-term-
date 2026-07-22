'use client';

import React, { useState } from 'react';
import { seedUnit1ToFirestore } from '@/lib/services/seedUnit1';

export const SeedDataButton: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleSeed = async () => {
    setLoading(true);
    const result = await seedUnit1ToFirestore();
    setLoading(false);
    
    if (result.success) {
      setStatus("🎉 Unit 1 content loaded into Firebase!");
    } else {
      setStatus("❌ Failed to load content.");
    }
  };

  return (
    <div className="p-4 bg-white rounded-2xl shadow-md border-2 border-lh-sky text-center">
      <button
        onClick={handleSeed}
        disabled={loading}
        className="bg-lh-orange hover:bg-orange-600 text-white font-black py-3 px-6 rounded-full shadow-lg transition-all"
      >
        {loading ? "Uploading to Firebase..." : "🌱 Upload Unit 1 Data to Firebase"}
      </button>
      {status && <p className="mt-2 text-sm font-bold text-slate-700">{status}</p>}
    </div>
  );
};

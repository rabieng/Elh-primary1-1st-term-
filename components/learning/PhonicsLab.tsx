'use client';

import React, { useState, useEffect } from 'react';
import { SoundEngine } from '../audio/SoundEffectsEngine';
import { BigButton } from '../ui/BigButton';

interface PhonicsLabProps {
  targetWord?: string;
  targetPhonics?: string;
  onSuccess?: () => void;
}

export const PhonicsLab: React.FC<PhonicsLabProps> = ({
  targetWord = 'HELLO',
  targetPhonics = '/h/ /e/ /l/ /o/',
  onSuccess,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [scoreStatus, setScoreStatus] = useState<'idle' | 'great' | 'try_again'>('idle');

  // نطق الكلمة المستهدفة بصوت Bella
  const playTargetAudio = () => {
    SoundEngine.playPop();
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(targetWord);
      utterance.lang = 'en-US';
      utterance.pitch = 1.3; // نبرة الصوت عالية ومبهجة لتشبه Bella
      utterance.rate = 0.8;  // سرعة نطق بطيئة تناسب الطفل
      window.speechSynthesis.speak(utterance);
    }
  };

  // التقاط صوت الطفل باستخدام Web Speech API
  const startSpeechRecognition = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Try Chrome or Safari!');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setFeedback("Listening... Speak now! 🎙️");
      SoundEngine.playPop();
    };

    recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript.toUpperCase();
      setSpokenText(result);
      setIsListening(false);
      evaluateSpeech(result);
    };

    recognition.onerror = () => {
      setIsListening(false);
      setFeedback("Bella didn't hear you clearly. Let's try again! 🐦");
    };

    recognition.start();
  };

  // تقييم النطق بناءً على مصفوفة التعزيز الإيجابي
  const evaluateSpeech = (spoken: string) => {
    if (spoken.includes(targetWord.toUpperCase())) {
      setScoreStatus('great');
      setFeedback("🌟 WOW! Perfect pronunciation! You earned 3 Stars! 🎉");
      SoundEngine.playSuccess();
      SoundEngine.playCheer();
      if (onSuccess) setTimeout(onSuccess, 3000);
    } else {
      setScoreStatus('try_again');
      setFeedback(`Almost there! You said "${spoken}". Listen to Bella and try again! ❤️`);
      SoundEngine.playPop();
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-md p-8 rounded-child border-8 border-lh-sky shadow-2xl max-w-xl w-full flex flex-col items-center text-center relative overflow-hidden">
      {/* قسم الشخصية المغنية Bella */}
      <div className="flex items-center gap-4 bg-sky-100 px-6 py-3 rounded-full border-4 border-lh-sky mb-6">
        <span className="text-4xl animate-bounce">🐦</span>
        <div className="text-left">
          <span className="block text-xs font-black text-lh-sky">BELLA SAYS:</span>
          <span className="text-lg font-extrabold text-slate-800">"Listen & Say with me!"</span>
        </div>
      </div>

      {/* الكلمة المستهدفة */}
      <div className="mb-6">
        <h2 className="text-6xl font-black text-lh-orange tracking-widest mb-2 drop-shadow-md">
          {targetWord}
        </h2>
        <span className="text-lg font-bold text-gray-500 bg-gray-100 px-4 py-1 rounded-full">
          Phonics: {targetPhonics}
        </span>
      </div>

      {/* زر الاستماع الأصلي بصوت Bella */}
      <button
        onClick={playTargetAudio}
        className="mb-8 flex items-center gap-3 bg-elh-yellow hover:bg-yellow-400 text-slate-900 font-black py-3 px-6 rounded-full shadow-md border-b-4 border-yellow-600 active:translate-y-1"
      >
        <span className="text-2xl">🔊</span> Listen to Bella
      </button>

      {/* زر التسجيل الصوتي الضخم */}
      <div className="relative mb-6">
        {isListening && (
          <div className="absolute -inset-4 rounded-full bg-elh-orange/30 animate-ping"></div>
        )}
        <button
          onClick={startSpeechRecognition}
          disabled={isListening}
          className={`
            w-32 h-32 rounded-full flex flex-col items-center justify-center gap-1
            text-white font-black shadow-2xl border-8 border-white transition-all transform
            ${isListening ? 'bg-red-500 scale-110' : 'bg-elh-orange hover:scale-105 active:scale-95'}
          `}
        >
          <span className="text-4xl">{isListening ? '🎙️' : '🎤'}</span>
          <span className="text-xs">{isListening ? 'LISTENING...' : 'TAP & SAY'}</span>
        </button>
      </div>

      {/* صندوق التغذية الراجعة من Joe */}
      {feedback && (
        <div
          className={`p-4 rounded-2xl border-4 w-full animate-pop ${
            scoreStatus === 'great'
              ? 'bg-green-100 border-green-500 text-green-900'
              : scoreStatus === 'try_again'
              ? 'bg-yellow-100 border-yellow-500 text-yellow-900'
              : 'bg-sky-100 border-lh-sky text-sky-900'
          }`}
        >
          <p className="font-extrabold text-lg">{feedback}</p>
        </div>
      )}
    </div>
  );
};

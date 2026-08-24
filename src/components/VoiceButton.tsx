import React from 'react';
import { Mic, MicOff } from 'lucide-react';

interface VoiceButtonProps {
  isListening: boolean;
  isSupported: boolean;
  onStart: () => void;
  onStop: () => void;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({ isListening, isSupported, onStart, onStop }) => {
  if (!isSupported) return null;

  return (
    <div className="relative inline-flex items-center justify-center">
      {isListening && (
        <div className="absolute inset-0 bg-red-400 opacity-75 animate-ping rounded-full pointer-events-none" />
      )}
      <button
        onClick={isListening ? onStop : onStart}
        aria-label={isListening ? 'Stop listening' : 'Start listening'}
        className={`relative w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105 z-10 ${
          isListening ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'
        }`}
      >
        {isListening ? <MicOff size={24} /> : <Mic size={24} />}
      </button>
    </div>
  );
};

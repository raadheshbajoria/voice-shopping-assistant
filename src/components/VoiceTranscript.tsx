import React, { useEffect, useState } from 'react';

interface VoiceTranscriptProps {
  interimTranscript: string;
  finalTranscript: string;
  lastAction: { intent: string; item: string; category?: string } | null;
  isListening: boolean;
}

export const VoiceTranscript: React.FC<VoiceTranscriptProps> = ({
  interimTranscript,
  finalTranscript,
  lastAction,
  isListening
}) => {
  const [displayAction, setDisplayAction] = useState(lastAction);

  useEffect(() => {
    if (lastAction) {
      setDisplayAction(lastAction);
      const timer = setTimeout(() => {
        setDisplayAction(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [lastAction]);

  if (!isListening && !displayAction && !finalTranscript) {
    return null;
  }

  const renderAction = () => {
    if (!displayAction) return null;
    const { intent, item, category } = displayAction;
    
    switch (intent) {
      case 'ADD':
        return <div className="text-green-600 dark:text-green-400 font-medium">✓ Added {item} {category ? `→ ${category}` : ''}</div>;
      case 'REMOVE':
        return <div className="text-red-600 dark:text-red-400 font-medium">✗ Removed {item}</div>;
      case 'MODIFY':
        return <div className="text-blue-600 dark:text-blue-400 font-medium">✎ Updated {item}</div>;
      case 'SEARCH':
        return <div className="text-blue-600 dark:text-blue-400 font-medium">🔍 Searching for {item}</div>;
      case 'CHECK':
        return <div className="text-green-600 dark:text-green-400 font-medium">☑ Checked off {item}</div>;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 mb-4 min-h-[80px] animate-fade-in transition-all">
      {displayAction && (
        <div className="mb-2">
          {renderAction()}
        </div>
      )}
      
      {finalTranscript && (
        <div className="text-gray-900 dark:text-gray-100 font-normal">
          "{finalTranscript}"
        </div>
      )}

      {isListening && interimTranscript && (
        <div className="text-gray-500 dark:text-gray-400 italic flex items-center gap-2 mt-2">
          <span className="flex gap-1">
            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
          </span>
          {interimTranscript}
        </div>
      )}
      
      {isListening && !interimTranscript && !finalTranscript && (
        <div className="text-gray-400 dark:text-gray-500 italic text-sm">
          Listening...
        </div>
      )}
    </div>
  );
};

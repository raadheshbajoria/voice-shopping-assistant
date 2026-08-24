import React from 'react';
import { Sparkles, RefreshCw, Sun, ArrowRightLeft, Link, Plus } from 'lucide-react';
import { Suggestion } from '../types';

interface SuggestionPanelProps {
  suggestions: Suggestion[];
  onAddItem: (itemName: string) => void;
}

export const SuggestionPanel: React.FC<SuggestionPanelProps> = ({ suggestions, onAddItem }) => {
  if (!suggestions || suggestions.length === 0) return null;

  const getTypeIcon = (type: Suggestion['type']) => {
    switch (type) {
      case 'frequency': return <RefreshCw size={14} />;
      case 'seasonal': return <Sun size={14} />;
      case 'substitute': return <ArrowRightLeft size={14} />;
      case 'cooccurrence': return <Link size={14} />;
      default: return <Sparkles size={14} />;
    }
  };

  const getTypeLabel = (type: Suggestion['type']) => {
    switch (type) {
      case 'frequency': return 'Buy Again';
      case 'seasonal': return 'In Season';
      case 'substitute': return 'Try Instead';
      case 'cooccurrence': return 'Goes well with';
      default: return 'Suggestion';
    }
  };

  const getTypeColor = (type: Suggestion['type']) => {
    switch (type) {
      case 'frequency': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case 'seasonal': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-800';
      case 'substitute': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 border-orange-200 dark:border-orange-800';
      case 'cooccurrence': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700';
    }
  };

  return (
    <div className="mb-6">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 px-1">
        <Sparkles size={16} className="text-yellow-500" />
        Suggestions
      </h3>
      
      <div className="flex overflow-x-auto scrollbar-hide gap-3 pb-2 px-1 snap-x">
        {suggestions.map((suggestion) => (
          <div 
            key={suggestion.id}
            className="flex flex-col min-w-[200px] w-[200px] bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow relative snap-start group"
          >
            <div className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full border mb-2 w-max ${getTypeColor(suggestion.type)}`}>
              {getTypeIcon(suggestion.type)}
              <span>{getTypeLabel(suggestion.type)}</span>
            </div>
            
            <span className="font-semibold text-gray-900 dark:text-white truncate pr-8">
              {suggestion.item}
            </span>
            
            <span className="text-xs text-gray-500 dark:text-gray-400 italic mt-1 line-clamp-2">
              {suggestion.reason}
            </span>
            
            <button
              onClick={() => onAddItem(suggestion.item)}
              className="absolute top-3 right-3 w-7 h-7 rounded-full bg-gray-50 dark:bg-gray-700 flex items-center justify-center text-blue-500 hover:bg-blue-500 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300"
              aria-label={`Add ${suggestion.item}`}
            >
              <Plus size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

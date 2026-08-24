import React, { useState, useEffect, useCallback } from 'react';
import { ShoppingCart, Loader2 } from 'lucide-react';
import { SupportedLanguage, Suggestion, ProductInfo } from '../types';
import { ShoppingProvider } from '../context/ShoppingContext';
import { useShoppingList } from '../hooks/useShoppingList';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { parseCommand } from '../engine/nlp/intentParser';
import { generateSuggestions } from '../engine/suggestions/engine';
import { searchProducts } from '../engine/search/productSearch';
import { categorizeItem } from '../engine/categories/categorizer';
import { getConfirmationMessage } from '../engine/nlp/multilingual';

// Components
import { VoiceButton } from './VoiceButton';
import { CommandInput } from './CommandInput';
import { VoiceTranscript } from './VoiceTranscript';
import { ShoppingList } from './ShoppingList';
import { SuggestionPanel } from './SuggestionPanel';
import { SearchResults } from './SearchResults';

const AppContent: React.FC = () => {
  const [language, setLanguage] = useState<SupportedLanguage>('en-US');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [searchResults, setSearchResults] = useState<ProductInfo[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [lastAction, setLastAction] = useState<{ intent: string; item: string; category?: string } | null>(null);

  const { items, history, addItem, removeItem, modifyItem, toggleCheck, clearList } = useShoppingList();
  const { transcript, interimTranscript, isListening, isSupported, startListening, stopListening, resetTranscript } = useSpeechRecognition(language);
  const { speak } = useSpeechSynthesis(language);

  // Initialize dark mode
  useEffect(() => {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Update suggestions when items change
  useEffect(() => {
    const newSuggestions = generateSuggestions(items, history);
    setSuggestions(newSuggestions);
  }, [items, history]);

  const [isProcessing, setIsProcessing] = useState(false);

  const processCommand = useCallback(async (text: string) => {
    if (!text.trim()) return;
    
    setIsProcessing(true);
    // Simulated delay to demonstrate loading state for UX
    await new Promise(resolve => setTimeout(resolve, 400));

    try {
      const parsed = parseCommand(text, language);
      
      switch (parsed.intent) {
        case 'ADD': {
          for (const item of parsed.items) {
            const category = categorizeItem(item.name);
            addItem(item.name, item.quantity, item.unit, category, item.brand);
            setLastAction({ intent: 'ADD', item: item.name, category });
            speak(getConfirmationMessage(language, 'ADD', item.name));
          }
          break;
        }
        case 'REMOVE': {
          for (const item of parsed.items) {
            const match = items.find(i => i.name.toLowerCase().includes(item.name.toLowerCase()));
            if (match) {
              removeItem(match.id);
              setLastAction({ intent: 'REMOVE', item: match.name });
              speak(getConfirmationMessage(language, 'REMOVE', match.name));
            }
          }
          break;
        }
        case 'MODIFY': {
          for (const item of parsed.items) {
            const match = items.find(i => i.name.toLowerCase().includes(item.name.toLowerCase()));
            if (match) {
              modifyItem(match.id, { quantity: item.quantity, unit: item.unit });
              setLastAction({ intent: 'MODIFY', item: match.name });
              speak(getConfirmationMessage(language, 'MODIFY', match.name));
            }
          }
          break;
        }
        case 'SEARCH': {
          const query = parsed.items[0]?.name || text.replace(/search for/i, '').trim();
          const results = searchProducts(query, parsed.filters);
          setSearchResults(results);
          setSearchQuery(query);
          setIsSearchVisible(true);
          setLastAction({ intent: 'SEARCH', item: query });
          break;
        }
        case 'CLEAR': {
          clearList();
          setLastAction({ intent: 'CLEAR', item: 'all items' });
          speak(getConfirmationMessage(language, 'CLEAR', 'all items'));
          break;
        }
        case 'CHECK': {
          for (const item of parsed.items) {
            const match = items.find(i => i.name.toLowerCase().includes(item.name.toLowerCase()));
            if (match) {
              toggleCheck(match.id);
              setLastAction({ intent: 'CHECK', item: match.name });
            }
          }
          break;
        }
        default:
          console.warn('Unknown command:', text);
      }
    } catch (err) {
      console.error('Error processing command', err);
    } finally {
      setIsProcessing(false);
    }
  }, [addItem, removeItem, modifyItem, toggleCheck, clearList, items, language, speak, history]);

  // Process voice transcript when final result arrives
  useEffect(() => {
    if (transcript) {
      processCommand(transcript);
      resetTranscript();
    }
  }, [transcript, processCommand, resetTranscript]);

  const handleManualAdd = (name: string) => {
    const category = categorizeItem(name);
    addItem(name, 1, 'pcs', category);
  };

  const handleSearchResultAdd = (product: ProductInfo) => {
    addItem(product.name, 1, product.defaultUnit, product.category, product.brand);
    setIsSearchVisible(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      <header className="sticky top-0 bg-white dark:bg-gray-800 shadow-sm z-20 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-lg mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShoppingCart className="text-blue-500" size={24} />
            <h1 className="font-bold text-lg">Voice Shopping</h1>
            {isProcessing && <Loader2 className="animate-spin text-blue-500 ml-2" size={20} />}
          </div>
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
            className="bg-gray-100 dark:bg-gray-700 text-sm rounded-md px-2 py-1 outline-none border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-400"
          >
            <option value="en-US">🇺🇸 EN</option>
            <option value="es-ES">🇪🇸 ES</option>
            <option value="hi-IN">🇮🇳 HI</option>
          </select>
        </div>
      </header>

      <main className="max-w-lg mx-auto pt-4 pb-28 px-4">
        <VoiceTranscript 
          isListening={isListening}
          interimTranscript={interimTranscript}
          finalTranscript={transcript}
          lastAction={lastAction}
        />
        
        <SuggestionPanel 
          suggestions={suggestions}
          onAddItem={handleManualAdd}
        />

        <SearchResults 
          results={searchResults}
          query={searchQuery}
          isVisible={isSearchVisible}
          onAddItem={handleSearchResultAdd}
          onClose={() => setIsSearchVisible(false)}
        />

        <ShoppingList 
          items={items}
          onToggle={toggleCheck}
          onRemove={removeItem}
          onClear={clearList}
        />
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-3 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <div className="flex-1">
            <CommandInput 
              onSubmit={processCommand}
              disabled={isListening}
            />
          </div>
          {isSupported && (
            <VoiceButton 
              isListening={isListening}
              isSupported={isSupported}
              onStart={startListening}
              onStop={stopListening}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ShoppingProvider>
      <AppContent />
    </ShoppingProvider>
  );
};

export default App;

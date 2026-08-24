import React from 'react';
import { X, Plus } from 'lucide-react';
import { ProductInfo } from '../types';
import { CATEGORY_MAP } from '../data/categories';

interface SearchResultsProps {
  results: ProductInfo[];
  query: string;
  isVisible: boolean;
  onAddItem: (product: ProductInfo) => void;
  onClose: () => void;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  results,
  query,
  isVisible,
  onAddItem,
  onClose
}) => {
  if (!isVisible || (!query && results.length === 0)) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-blue-100 dark:border-blue-900/30 overflow-hidden mb-6 animate-fade-in relative z-10">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-blue-50 dark:bg-gray-800/80">
        <h3 className="font-medium text-gray-900 dark:text-white text-sm">
          Search Results for "{query}"
        </h3>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          aria-label="Close search results"
        >
          <X size={18} />
        </button>
      </div>

      <div className="max-h-[300px] overflow-y-auto">
        {results.length === 0 ? (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400 text-sm">
            No products found for "{query}".
          </div>
        ) : (
          <div className="divide-y divide-gray-50 dark:divide-gray-700/50">
            {results.slice(0, 10).map((product, idx) => {
              const catInfo = CATEGORY_MAP[product.category] || { label: product.category, emoji: '📦' };
              
              return (
                <div key={idx} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900 dark:text-gray-100">{product.name}</span>
                      {product.organic && (
                        <span className="text-[10px] font-medium bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 px-1.5 py-0.5 rounded-sm flex items-center gap-0.5">
                          🌱 Organic
                        </span>
                      )}
                      <span className="text-xs text-gray-500 flex items-center gap-1" title={catInfo.label}>
                        {catInfo.emoji}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {product.brand && <span>{product.brand}</span>}
                      {product.brand && product.priceRange && <span>•</span>}
                      {product.priceRange && (
                        <span>${product.priceRange.min.toFixed(2)} - ${product.priceRange.max.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => onAddItem(product)}
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-500 hover:text-white transition-colors"
                    aria-label={`Add ${product.name}`}
                  >
                    <Plus size={18} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

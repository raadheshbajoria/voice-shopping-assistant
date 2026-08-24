import React from 'react';
import { Check, Trash2 } from 'lucide-react';
import { ShoppingItem as ShoppingItemType } from '../types';
import { CATEGORY_MAP } from '../data/categories';

interface ShoppingItemProps {
  item: ShoppingItemType;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export const ShoppingItem: React.FC<ShoppingItemProps> = ({ item, onToggle, onRemove }) => {
  const categoryInfo = CATEGORY_MAP[item.category] || { label: item.category, emoji: '📦', color: 'gray' };

  return (
    <div className="group flex items-center justify-between py-3 px-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
      <div className="flex items-center gap-3 flex-1">
        <button
          onClick={() => onToggle(item.id)}
          className={`flex items-center justify-center w-6 h-6 rounded-full border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300 ${
            item.checked 
              ? 'bg-green-500 border-green-500' 
              : 'border-gray-300 dark:border-gray-500'
          }`}
          aria-label={item.checked ? 'Uncheck item' : 'Check item'}
        >
          {item.checked && <Check size={14} className="text-white" />}
        </button>
        
        <div className="flex flex-col">
          <span className={`text-base font-medium transition-all ${
            item.checked ? 'line-through opacity-50 text-gray-500' : 'text-gray-900 dark:text-gray-100'
          }`}>
            {item.name}
          </span>
          {item.quantity > 1 && (
            <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full w-max mt-1">
              {item.quantity} {item.unit}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm flex items-center gap-1 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded-md border border-gray-200 dark:border-gray-700" title={categoryInfo.label}>
          <span>{categoryInfo.emoji}</span>
          <span className="hidden sm:inline text-xs text-gray-600 dark:text-gray-300">{categoryInfo.label}</span>
        </span>
        
        <button
          onClick={() => onRemove(item.id)}
          className="text-red-400 hover:text-red-600 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity p-2 focus:outline-none focus:opacity-100"
          aria-label={`Remove ${item.name}`}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ShoppingCart, Trash2 } from 'lucide-react';
import { ShoppingItem as ShoppingItemType, Category } from '../types';
import { ShoppingItem } from './ShoppingItem';
import { CATEGORY_MAP } from '../data/categories';

interface ShoppingListProps {
  items: ShoppingItemType[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export const ShoppingList: React.FC<ShoppingListProps> = ({ items, onToggle, onRemove, onClear }) => {
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

  const toggleCategory = (category: string) => {
    setCollapsedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear your entire list?')) {
      onClear();
    }
  };

  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<Category | string, ShoppingItemType[]>);

  const hasItems = items.length > 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden mb-6">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-lg text-gray-900 dark:text-white">Shopping List</h2>
          {hasItems && (
            <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs font-medium px-2 py-0.5 rounded-full">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          )}
        </div>
        
        {hasItems && (
          <button 
            onClick={handleClearAll}
            className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm font-medium transition-colors"
          >
            <Trash2 size={16} />
            <span className="hidden sm:inline">Clear All</span>
          </button>
        )}
      </div>

      {!hasItems ? (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
          <ShoppingCart size={48} className="text-gray-300 dark:text-gray-600 mb-4" />
          <p className="text-gray-900 dark:text-gray-100 font-medium text-lg">Your list is empty</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Try saying "Add milk" or type a command below</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {Object.entries(groupedItems).map(([category, categoryItems]) => {
            const isCollapsed = collapsedCategories[category];
            const catInfo = CATEGORY_MAP[category as Category] || { label: category, emoji: '📦' };
            
            return (
              <div key={category} className="flex flex-col">
                <button
                  onClick={() => toggleCategory(category)}
                  className="flex items-center justify-between px-4 py-2 bg-gray-50/50 dark:bg-gray-800/30 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors w-full"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{catInfo.emoji}</span>
                    <span className="font-medium text-sm text-gray-700 dark:text-gray-300">{catInfo.label}</span>
                    <span className="text-xs text-gray-400 dark:text-gray-500">({categoryItems.length})</span>
                  </div>
                  {isCollapsed ? <ChevronDown size={16} className="text-gray-500" /> : <ChevronUp size={16} className="text-gray-500" />}
                </button>
                
                {!isCollapsed && (
                  <div>
                    {categoryItems.map(item => (
                      <ShoppingItem 
                        key={item.id} 
                        item={item} 
                        onToggle={onToggle} 
                        onRemove={onRemove} 
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

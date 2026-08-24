import React from 'react';
import { Category } from '../types';
import { CATEGORY_MAP } from '../data/categories';

interface CategoryBadgeProps {
  category: Category;
  size?: 'sm' | 'md';
}

export function CategoryBadge({ category, size = 'sm' }: CategoryBadgeProps) {
  const categoryInfo = CATEGORY_MAP[category] || { label: 'Unknown', emoji: '❓', color: 'bg-gray-500' };
  
  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1';
  
  return (
    <span 
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${sizeClasses} ${categoryInfo.color} bg-opacity-20 text-gray-800 dark:text-gray-200`}
    >
      <span aria-hidden="true">{categoryInfo.emoji}</span>
      {categoryInfo.label}
    </span>
  );
}

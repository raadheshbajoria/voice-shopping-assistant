import { Category, CategoryInfo } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  { id: 'dairy', label: 'Dairy & Eggs', emoji: '🥛', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
  { id: 'produce', label: 'Produce', emoji: '🥬', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  { id: 'meat', label: 'Meat & Seafood', emoji: '🥩', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
  { id: 'bakery', label: 'Bakery', emoji: '🍞', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' },
  { id: 'snacks', label: 'Snacks', emoji: '🍿', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' },
  { id: 'beverages', label: 'Beverages', emoji: '🥤', color: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200' },
  { id: 'frozen', label: 'Frozen', emoji: '🧊', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200' },
  { id: 'household', label: 'Household', emoji: '🏠', color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200' },
  { id: 'personal_care', label: 'Personal Care', emoji: '🧴', color: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200' },
  { id: 'other', label: 'Other', emoji: '📦', color: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200' },
];

export const CATEGORY_MAP: Record<Category, CategoryInfo> = CATEGORIES.reduce((acc, cat) => {
  acc[cat.id] = cat;
  return acc;
}, {} as Record<Category, CategoryInfo>);

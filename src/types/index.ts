export type Category = 'dairy' | 'produce' | 'meat' | 'bakery' | 'snacks' | 'beverages' | 'frozen' | 'household' | 'personal_care' | 'other';

export type Intent = 'ADD' | 'REMOVE' | 'MODIFY' | 'SEARCH' | 'CLEAR' | 'CHECK' | 'UNKNOWN';

export type SupportedLanguage = 'en-US' | 'es-ES' | 'hi-IN';

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: Category;
  checked: boolean;
  addedAt: number;
  brand?: string;
  priceRange?: { min: number; max: number };
}

export interface ParsedItem {
  name: string;
  quantity: number;
  unit: string;
  brand?: string;
}

export interface SearchFilters {
  priceMax?: number;
  priceMin?: number;
  brand?: string;
  organic?: boolean;
  category?: Category;
}

export interface ParsedCommand {
  intent: Intent;
  items: ParsedItem[];
  filters?: SearchFilters;
  raw: string;
}

export interface ProductInfo {
  name: string;
  category: Category;
  defaultUnit: string;
  keywords: string[];
  organic?: boolean;
  brand?: string;
  priceRange?: { min: number; max: number };
}

export interface Suggestion {
  id: string;
  type: 'frequency' | 'seasonal' | 'substitute' | 'cooccurrence';
  item: string;
  reason: string;
  category: Category;
}

export interface ShoppingHistoryEntry {
  item: string;
  category: Category;
  addedAt: number;
  quantity: number;
}

export interface CategoryInfo {
  id: Category;
  label: string;
  emoji: string;
  color: string;
}

export interface LanguageConfig {
  code: SupportedLanguage;
  label: string;
  flag: string;
}

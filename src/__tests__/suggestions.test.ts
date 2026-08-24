import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generateSuggestions } from '../engine/suggestions/engine';
import { ShoppingItem, ShoppingHistoryEntry } from '../types';

const makeItem = (name: string, category = 'other' as const): ShoppingItem => ({
  id: Math.random().toString(),
  name,
  quantity: 1,
  unit: 'pcs',
  category,
  checked: false,
  addedAt: Date.now()
});

const makeHistory = (name: string, count: number): ShoppingHistoryEntry[] => {
  return Array.from({ length: count }, (_, i) => ({
    item: name,
    category: 'other' as const,
    addedAt: Date.now() - (i * 24 * 60 * 60 * 1000),
    quantity: 1
  }));
};

describe('Suggestion engine', () => {
  describe('Frequency-based suggestions', () => {
    it('Items added 3+ times appear in suggestions when not in current list', () => {
      const history = makeHistory('frequent_item', 4);
      const suggestions = generateSuggestions([], history);
      expect(suggestions.some(s => s.item === 'frequent_item')).toBe(true);
    });

    it('Items already in current list are NOT suggested', () => {
      const history = makeHistory('frequent_item', 4);
      const items = [makeItem('frequent_item')];
      const suggestions = generateSuggestions(items, history);
      expect(suggestions.some(s => s.item === 'frequent_item')).toBe(false);
    });

    it('Items added only 1-2 times are NOT suggested', () => {
      const history = makeHistory('rare_item', 2);
      const suggestions = generateSuggestions([], history);
      expect(suggestions.some(s => s.item === 'rare_item')).toBe(false);
    });
  });

  describe('Co-occurrence suggestions', () => {
    it('Adding pasta suggests tomato sauce or parmesan', () => {
      const items = [makeItem('pasta')];
      const suggestions = generateSuggestions(items, []);
      const hasCooc = suggestions.some(s => s.item === 'tomato sauce' || s.item === 'parmesan');
      expect(hasCooc).toBe(true);
    });

    it('Adding cereal suggests milk', () => {
      const items = [makeItem('cereal')];
      const suggestions = generateSuggestions(items, []);
      expect(suggestions.some(s => s.item === 'milk')).toBe(true);
    });

    it('Empty current items produces no co-occurrence suggestions', () => {
      const suggestions = generateSuggestions([], []);
      expect(suggestions.some(s => s.type === 'cooccurrence')).toBe(false);
    });
  });

  describe('Seasonal suggestions', () => {
    it('returns some seasonal suggestions (since seasonal always runs)', () => {
      const suggestions = generateSuggestions([], []);
      expect(suggestions.some(s => s.type === 'seasonal')).toBe(true);
    });

    it('Seasonal suggestions have type="seasonal"', () => {
      const suggestions = generateSuggestions([], []);
      const seasonal = suggestions.filter(s => s.type === 'seasonal');
      expect(seasonal.length).toBeGreaterThan(0);
    });
  });

  describe('Substitute suggestions', () => {
    it('Adding milk may produce substitute suggestion', () => {
      const items = [makeItem('milk')];
      const suggestions = generateSuggestions(items, []);
      const hasSub = suggestions.some(s => s.item.includes('milk') && s.type === 'substitute');
      expect(hasSub).toBe(true);
    });

    it('Substitute suggestions have type="substitute"', () => {
      const items = [makeItem('milk')];
      const suggestions = generateSuggestions(items, []);
      const substitutes = suggestions.filter(s => s.type === 'substitute');
      expect(substitutes.length).toBeGreaterThan(0);
    });
  });

  describe('General', () => {
    it('Returns at most 10 suggestions total', () => {
      const history = [
        ...makeHistory('a', 5), ...makeHistory('b', 5), ...makeHistory('c', 5),
        ...makeHistory('d', 5), ...makeHistory('e', 5), ...makeHistory('f', 5),
        ...makeHistory('g', 5), ...makeHistory('h', 5), ...makeHistory('i', 5),
        ...makeHistory('j', 5), ...makeHistory('k', 5), ...makeHistory('l', 5)
      ];
      const suggestions = generateSuggestions([], history);
      expect(suggestions.length).toBeLessThanOrEqual(10);
    });

    it('No duplicate item names in suggestions', () => {
      const items = [makeItem('pasta')];
      const history = makeHistory('tomato sauce', 5);
      const suggestions = generateSuggestions(items, history);
      
      const names = suggestions.map(s => s.item);
      const uniqueNames = new Set(names);
      expect(names.length).toBe(uniqueNames.size);
    });

    it('Empty items + empty history still returns suggestions', () => {
      const suggestions = generateSuggestions([], []);
      expect(suggestions.length).toBeGreaterThan(0);
    });
  });
});

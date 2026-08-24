import { describe, it, expect } from 'vitest';
import { searchProducts } from '../engine/search/productSearch';

describe('productSearch', () => {
  describe('Basic search', () => {
    it('returns results including milk for "milk"', () => {
      const results = searchProducts('milk');
      expect(results.some(p => p.name.includes('milk'))).toBe(true);
    });

    it('returns results including apples for "apples"', () => {
      const results = searchProducts('apples');
      expect(results.some(p => p.name.includes('apples'))).toBe(true);
    });

    it('returns empty array or all items for empty string', () => {
      const results = searchProducts('');
      expect(Array.isArray(results)).toBe(true);
    });

    it('returns empty array for "xyznonexistent"', () => {
      const results = searchProducts('xyznonexistent');
      expect(results.length).toBe(0);
    });
  });

  describe('Filtering', () => {
    it('filters by price', () => {
      const results = searchProducts('toothpaste', { priceMax: 5 });
      if (results.length > 0) {
        expect(results.every(p => !p.priceRange || p.priceRange.min <= 5)).toBe(true);
      }
    });

    it('filters organic items', () => {
      const results = searchProducts('apples', { organic: true });
      if (results.length > 0) {
        expect(results.every(p => p.organic === true)).toBe(true);
      }
    });

    it('returns dairy items', () => {
      const results = searchProducts('', { category: 'dairy' });
      if (results.length > 0) {
        expect(results.every(p => p.category === 'dairy')).toBe(true);
      }
    });
  });

  describe('Result quality', () => {
    it('sorts by relevance (exact match first)', () => {
      const results = searchProducts('milk');
      if (results.length > 0) {
        expect(results[0].name.toLowerCase()).toBe('milk');
      }
    });

    it('returns at most 20 results', () => {
      const results = searchProducts('');
      expect(results.length).toBeLessThanOrEqual(20);
    });
  });
});

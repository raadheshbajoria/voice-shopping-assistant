import { describe, it, expect } from 'vitest';
import { categorizeItem, findProduct } from '../engine/categories/categorizer';

describe('categorizer', () => {
  describe('Exact matches', () => {
    it('categorizes milk', () => expect(categorizeItem('milk')).toBe('dairy'));
    it('categorizes apples', () => expect(categorizeItem('apples')).toBe('produce'));
    it('categorizes chicken breast', () => expect(categorizeItem('chicken breast')).toBe('meat'));
    it('categorizes bread', () => expect(categorizeItem('bread')).toBe('bakery'));
    it('categorizes chips', () => expect(categorizeItem('chips')).toBe('snacks'));
    it('categorizes water', () => expect(categorizeItem('water')).toBe('beverages'));
    it('categorizes frozen pizza', () => expect(categorizeItem('frozen pizza')).toBe('frozen'));
    it('categorizes paper towels', () => expect(categorizeItem('paper towels')).toBe('household'));
    it('categorizes shampoo', () => expect(categorizeItem('shampoo')).toBe('personal_care'));
  });

  describe('Case insensitive', () => {
    it('categorizes MILK as dairy', () => {
      expect(categorizeItem('MILK')).toBe('dairy');
    });
    it('categorizes Apples as produce', () => {
      expect(categorizeItem('Apples')).toBe('produce');
    });
  });

  describe('Fuzzy matching', () => {
    it('categorizes mlk or milkk as dairy', () => {
      expect(categorizeItem('mlk')).toBe('dairy');
      expect(categorizeItem('milkk')).toBe('dairy');
    });
  });

  describe('Unknown items', () => {
    it('categorizes xyzabc123 as other', () => {
      expect(categorizeItem('xyzabc123')).toBe('other');
    });
    it('categorizes random gadget as other', () => {
      expect(categorizeItem('random gadget')).toBe('other');
    });
  });

  describe('findProduct', () => {
    it('returns non-null product for milk', () => {
      const product = findProduct('milk');
      expect(product).not.toBeNull();
      expect(product?.category).toBe('dairy');
    });

    it('returns null for xyzabc123', () => {
      expect(findProduct('xyzabc123')).toBeNull();
    });
  });
});

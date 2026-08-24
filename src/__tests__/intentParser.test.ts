import { describe, it, expect } from 'vitest';
import { parseCommand, extractItemName } from '../engine/nlp/intentParser';

describe('intentParser', () => {
  describe('ADD intent', () => {
    it('parses "add milk"', () => {
      const res = parseCommand('add milk', 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name === 'milk')).toBe(true);
      expect(res.items[0].quantity).toBe(1);
    });

    it('parses "Add 2 bottles of water"', () => {
      const res = parseCommand('Add 2 bottles of water', 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items[0].name).toBe('water');
      expect(res.items[0].quantity).toBe(2);
      expect(res.items[0].unit).toContain('bottle');
    });

    it('parses "I need apples"', () => {
      const res = parseCommand('I need apples', 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name === 'apples')).toBe(true);
    });

    it('parses "I want to buy bananas"', () => {
      const res = parseCommand('I want to buy bananas', 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name === 'bananas')).toBe(true);
    });

    it('parses "buy me eggs"', () => {
      const res = parseCommand('buy me eggs', 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name === 'eggs')).toBe(true);
    });

    it('parses "get me some bread"', () => {
      const res = parseCommand('get me some bread', 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name === 'bread')).toBe(true);
    });

    it('parses "we need milk"', () => {
      const res = parseCommand('we need milk', 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name.includes('milk'))).toBe(true);
    });

    it('parses "pick up oranges"', () => {
      const res = parseCommand('pick up oranges', 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name.includes('oranges'))).toBe(true);
    });

    it('parses "don\'t forget toilet paper"', () => {
      const res = parseCommand("don't forget toilet paper", 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name.includes('toilet paper'))).toBe(true);
    });
  });

  describe('REMOVE intent', () => {
    it('parses "remove milk from my list"', () => {
      const res = parseCommand('remove milk from my list', 'en-US');
      expect(res.intent).toBe('REMOVE');
      expect(res.items.some(i => i.name === 'milk')).toBe(true);
    });

    it('parses "delete bread"', () => {
      const res = parseCommand('delete bread', 'en-US');
      expect(res.intent).toBe('REMOVE');
      expect(res.items.some(i => i.name === 'bread')).toBe(true);
    });

    it('parses "take off eggs"', () => {
      const res = parseCommand('take off eggs', 'en-US');
      expect(res.intent).toBe('REMOVE');
    });
  });

  describe('SEARCH intent', () => {
    it('parses "find organic apples"', () => {
      const res = parseCommand('find organic apples', 'en-US');
      expect(res.intent).toBe('SEARCH');
      expect(res.filters?.organic).toBe(true);
    });

    it('parses "search for toothpaste under $5"', () => {
      const res = parseCommand('search for toothpaste under $5', 'en-US');
      expect(res.intent).toBe('SEARCH');
      expect(res.filters?.priceMax).toBe(5);
    });

    it('parses "find me cheese"', () => {
      const res = parseCommand('find me cheese', 'en-US');
      expect(res.intent).toBe('SEARCH');
      expect(res.items.some(i => i.name.includes('cheese'))).toBe(true);
    });
  });

  describe('CLEAR intent', () => {
    it('parses "clear the list"', () => {
      const res = parseCommand('clear the list', 'en-US');
      expect(res.intent).toBe('CLEAR');
      expect(res.items).toEqual([]);
    });

    it('parses "start over"', () => {
      const res = parseCommand('start over', 'en-US');
      expect(res.intent).toBe('CLEAR');
    });
  });

  describe('CHECK intent', () => {
    it('parses "check off milk"', () => {
      const res = parseCommand('check off milk', 'en-US');
      expect(res.intent).toBe('CHECK');
      expect(res.items.some(i => i.name.includes('milk'))).toBe(true);
    });

    it('parses "done with eggs"', () => {
      const res = parseCommand('done with eggs', 'en-US');
      expect(res.intent).toBe('CHECK');
    });

    it('parses "got the bread"', () => {
      const res = parseCommand('got the bread', 'en-US');
      expect(res.intent).toBe('CHECK');
    });
  });

  describe('Multi-item commands', () => {
    it('parses "add apples and bananas"', () => {
      const res = parseCommand('add apples and bananas', 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items.length).toBe(2);
    });

    it('parses "I need milk, eggs, and bread"', () => {
      const res = parseCommand('I need milk, eggs, and bread', 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items.length).toBe(3);
    });

    it('parses "buy apples, oranges and grapes"', () => {
      const res = parseCommand('buy apples, oranges and grapes', 'en-US');
      expect(res.intent).toBe('ADD');
      expect(res.items.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Edge cases', () => {
    it('handles empty string', () => {
      const res = parseCommand('', 'en-US');
      expect(res.intent).toBe('UNKNOWN');
    });

    it('handles "hello world"', () => {
      const res = parseCommand('hello world', 'en-US');
      expect(res.intent).toBe('UNKNOWN');
    });

    it('handles "add" with no item', () => {
      const res = parseCommand('add', 'en-US');
      // Bare 'add' without an item name returns UNKNOWN since
      // regex patterns require whitespace after the command verb
      expect(res.intent).toBe('UNKNOWN');
      expect(res.items).toEqual([]);
    });
  });

  describe('extractItemName', () => {
    it('removes stop words from beginning and end', () => {
      expect(extractItemName('the milk please', 'en-US')).not.toContain('the');
      expect(extractItemName('the milk please', 'en-US')).not.toContain('please');
    });

    it('removes "from my list" suffix', () => {
      expect(extractItemName('milk from my list', 'en-US')).toBe('milk');
    });
  });
});

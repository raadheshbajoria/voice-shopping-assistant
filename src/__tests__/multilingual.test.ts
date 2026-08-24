import { describe, it, expect } from 'vitest';
import { parseCommand } from '../engine/nlp/intentParser';
import { getConfirmationMessage, getStopWords, getConjunctions } from '../engine/nlp/multilingual';

describe('Multilingual support', () => {
  describe('Spanish commands', () => {
    it('parses "agregar leche"', () => {
      const res = parseCommand('agregar leche', 'es-ES');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name.includes('leche'))).toBe(true);
    });

    it('parses "necesito manzanas"', () => {
      const res = parseCommand('necesito manzanas', 'es-ES');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name.includes('manzanas'))).toBe(true);
    });

    it('parses "quitar pan"', () => {
      const res = parseCommand('quitar pan', 'es-ES');
      expect(res.intent).toBe('REMOVE');
      expect(res.items.some(i => i.name.includes('pan'))).toBe(true);
    });

    it('parses "buscar queso"', () => {
      const res = parseCommand('buscar queso', 'es-ES');
      expect(res.intent).toBe('SEARCH');
      expect(res.items.some(i => i.name.includes('queso'))).toBe(true);
    });

    it('parses "comprar huevos"', () => {
      const res = parseCommand('comprar huevos', 'es-ES');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name.includes('huevos'))).toBe(true);
    });
  });

  describe('Hindi commands', () => {
    it('parses "जोड़ो दूध"', () => {
      const res = parseCommand('जोड़ो दूध', 'hi-IN');
      expect(res.intent).toBe('ADD');
      expect(res.items.some(i => i.name.includes('दूध'))).toBe(true);
    });

    it('parses "मुझे सेब चाहिए"', () => {
      const res1 = parseCommand('मुझे सेब चाहिए', 'hi-IN');
      expect(res1.intent).toBe('ADD');
      
      const res2 = parseCommand('खरीदो सेब', 'hi-IN');
      expect(res2.intent).toBe('ADD');
    });

    it('parses "हटाओ दूध"', () => {
      const res = parseCommand('हटाओ दूध', 'hi-IN');
      expect(res.intent).toBe('REMOVE');
    });
  });

  describe('Confirmation messages', () => {
    it('returns English confirmation', () => {
      const msg = getConfirmationMessage('en-US', 'ADD', 'milk');
      expect(msg.toLowerCase()).toContain('milk');
      expect(msg.toLowerCase()).toContain('added');
    });

    it('returns Spanish confirmation', () => {
      const msg = getConfirmationMessage('es-ES', 'ADD', 'leche');
      expect(msg.toLowerCase()).toContain('leche');
      expect(msg.toLowerCase()).toContain('añadid');
    });

    it('returns Hindi confirmation', () => {
      const msg = getConfirmationMessage('hi-IN', 'ADD', 'दूध');
      expect(msg).toContain('दूध');
    });
  });

  describe('Helper functions', () => {
    it('returns correct English stop words', () => {
      const words = getStopWords('en-US');
      expect(words).toContain('the');
      expect(words).toContain('my');
    });

    it('returns correct Spanish stop words', () => {
      const words = getStopWords('es-ES');
      expect(words).toContain('el');
      expect(words).toContain('la');
    });

    it('returns correct English conjunctions', () => {
      const conj = getConjunctions('en-US');
      expect(conj).toContain('and');
    });

    it('returns correct Spanish conjunctions', () => {
      const conj = getConjunctions('es-ES');
      expect(conj).toContain('y');
    });
  });
});

import { ShoppingItem, ShoppingHistoryEntry, Suggestion } from '../../types';
import { getSeasonalSuggestions } from './seasonal';
import { getSubstituteSuggestions } from './substitutes';
import { categorizeItem } from '../categories/categorizer';
import { generateId } from '../../utils/helpers';

const PAIRINGS: Record<string, string[]> = {
  'pasta': ['tomato sauce', 'parmesan'],
  'bread': ['butter', 'jam'],
  'coffee': ['creamer', 'sugar'],
  'chips': ['salsa', 'dip'],
  'cereal': ['milk'],
  'hamburger buns': ['ground beef', 'ketchup', 'mustard'],
  'peanut butter': ['jelly', 'bread'],
  'taco shells': ['ground beef', 'cheese', 'lettuce', 'salsa']
};

export function generateSuggestions(currentItems: ShoppingItem[], history: ShoppingHistoryEntry[]): Suggestion[] {
  let suggestions: Suggestion[] = [];
  const currentNames = new Set(currentItems.map(i => i.name.toLowerCase().trim()));
  
  // 1. Frequency-based
  const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
  const recentHistory = history.filter(h => h.addedAt >= thirtyDaysAgo);
  
  const counts: Record<string, number> = {};
  for (const entry of recentHistory) {
    const name = entry.item.toLowerCase();
    counts[name] = (counts[name] || 0) + 1;
  }
  
  for (const [item, count] of Object.entries(counts)) {
    if (count >= 3 && !currentNames.has(item)) {
      suggestions.push({
        id: generateId(),
        type: 'frequency',
        item,
        reason: 'You buy this often',
        category: categorizeItem(item)
      });
    }
  }

  // 2. Co-occurrence
  for (const current of currentItems) {
    const pairings = PAIRINGS[current.name.toLowerCase().trim()];
    if (pairings) {
      for (const pair of pairings) {
        if (!currentNames.has(pair.toLowerCase())) {
          suggestions.push({
            id: generateId(),
            type: 'cooccurrence',
            item: pair,
            reason: `Pairs well with ${current.name}`,
            category: categorizeItem(pair)
          });
        }
      }
    }
  }

  // 3. Seasonal
  suggestions = suggestions.concat(getSeasonalSuggestions());

  // 4. Substitutes
  suggestions = suggestions.concat(getSubstituteSuggestions(Array.from(currentNames)));

  // Deduplicate by item name
  const uniqueSuggestions: Suggestion[] = [];
  const seenItems = new Set<string>();
  
  for (const sugg of suggestions) {
    const itemLower = sugg.item.toLowerCase();
    if (!seenItems.has(itemLower) && !currentNames.has(itemLower)) {
      seenItems.add(itemLower);
      uniqueSuggestions.push(sugg);
    }
    if (uniqueSuggestions.length >= 10) break;
  }
  
  return uniqueSuggestions;
}

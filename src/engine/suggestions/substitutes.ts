import { Suggestion } from '../../types';
import { SUBSTITUTES } from '../../data/substitutes';
import { categorizeItem } from '../categories/categorizer';
import { generateId } from '../../utils/helpers';

export function getSubstituteSuggestions(currentItems: string[]): Suggestion[] {
  const suggestions: Suggestion[] = [];
  
  const normalizedCurrent = currentItems.map(i => i.toLowerCase().trim());
  
  for (const item of normalizedCurrent) {
    const alternatives = SUBSTITUTES[item];
    if (alternatives && alternatives.length > 0) {
      // Suggest the first alternative
      const alt = alternatives[0];
      
      // Don't suggest if it's already in the list
      if (!normalizedCurrent.includes(alt.name.toLowerCase())) {
        suggestions.push({
          id: generateId(),
          type: 'substitute',
          item: alt.name,
          reason: alt.reason,
          category: categorizeItem(alt.name),
        });
      }
    }
    
    if (suggestions.length >= 5) break;
  }
  
  return suggestions;
}

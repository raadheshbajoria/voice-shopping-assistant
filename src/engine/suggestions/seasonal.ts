import { Suggestion } from '../../types';
import { SEASONAL_ITEMS } from '../../data/seasonalItems';
import { generateId } from '../../utils/helpers';
import { categorizeItem } from '../categories/categorizer';

export function getSeasonalSuggestions(): Suggestion[] {
  const currentMonth = new Date().getMonth(); // 0-11
  
  const seasonalData = SEASONAL_ITEMS[currentMonth];
  if (!seasonalData) return [];

  return seasonalData.items.slice(0, 5).map(itemName => ({
    id: generateId(),
    type: 'seasonal' as const,
    item: itemName,
    reason: `In season right now (${seasonalData.label})`,
    category: categorizeItem(itemName),
  }));
}

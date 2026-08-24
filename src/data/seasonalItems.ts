export const SEASONAL_ITEMS: Record<number, { items: string[]; label: string }> = {
  0: { items: ['citrus fruits', 'root vegetables', 'kale', 'Brussels sprouts', 'grapefruit'], label: 'Winter Harvest' }, // January
  1: { items: ['broccoli', 'cauliflower', 'cabbage', 'sweet potatoes', 'turnips'], label: 'Late Winter' }, // February
  2: { items: ['asparagus', 'spinach', 'peas', 'radishes', 'artichokes'], label: 'Early Spring' }, // March
  3: { items: ['strawberries', 'rhubarb', 'spring onions', 'lettuce', 'fennel'], label: 'Spring Produce' }, // April
  4: { items: ['apricots', 'cherries', 'zucchini', 'blueberries', 'mangoes'], label: 'Late Spring' }, // May
  5: { items: ['watermelon', 'peaches', 'tomatoes', 'corn', 'plums'], label: 'Early Summer' }, // June
  6: { items: ['berries', 'corn', 'watermelon', 'cucumber', 'nectarines'], label: 'Peak Summer' }, // July
  7: { items: ['bell peppers', 'eggplant', 'figs', 'grapes', 'melons'], label: 'Late Summer' }, // August
  8: { items: ['apples', 'pears', 'pumpkins', 'squash', 'pomegranates'], label: 'Early Fall' }, // September
  9: { items: ['sweet potatoes', 'cranberries', 'apples', 'pumpkins', 'brussels sprouts'], label: 'Autumn Harvest' }, // October
  10: { items: ['cranberries', 'winter squash', 'turnips', 'kale', 'chestnuts'], label: 'Late Fall' }, // November
  11: { items: ['pomegranates', 'citrus fruits', 'root vegetables', 'celeriac', 'pears'], label: 'Early Winter' } // December
};

export function getSeasonalSuggestions(month: number): { item: string; reason: string }[] {
  const seasonalData = SEASONAL_ITEMS[month % 12];
  if (!seasonalData) return [];

  return seasonalData.items.map(item => ({
    item,
    reason: `In season right now (${seasonalData.label})`
  }));
}

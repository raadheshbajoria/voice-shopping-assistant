export function generateId(): string {
  return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
}

export function fuzzyMatch(input: string, target: string): number {
  const s1 = input.toLowerCase();
  const s2 = target.toLowerCase();
  if (s1 === s2) return 1.0;
  if (s1.includes(s2) || s2.includes(s1)) return 0.8;
  
  // Basic Levenshtein distance for similarity
  const track = Array(s2.length + 1).fill(null).map(() =>
    Array(s1.length + 1).fill(null));
  for (let i = 0; i <= s1.length; i += 1) track[0][i] = i;
  for (let j = 0; j <= s2.length; j += 1) track[j][0] = j;
  
  for (let j = 1; j <= s2.length; j += 1) {
    for (let i = 1; i <= s1.length; i += 1) {
      const indicator = s1[i - 1] === s2[j - 1] ? 0 : 1;
      track[j][i] = Math.min(
        track[j][i - 1] + 1, // deletion
        track[j - 1][i] + 1, // insertion
        track[j - 1][i - 1] + indicator, // substitution
      );
    }
  }
  
  const distance = track[s2.length][s1.length];
  const maxLen = Math.max(s1.length, s2.length);
  return (maxLen - distance) / maxLen;
}

export function normalizeText(text: string): string {
  return text.toLowerCase().trim().replace(/\s+/g, ' ');
}

export function formatQuantity(qty: number, unit: string): string {
  if (!unit || unit === 'each' || unit === 'pack') {
    return `${qty}${unit === 'pack' ? ' packs' : ''}`;
  }
  return `${qty} ${unit}${qty > 1 && !unit.endsWith('s') ? 's' : ''}`;
}

export function debounce<T extends (...args: any[]) => void>(fn: T, ms: number): T {
  let timeoutId: ReturnType<typeof setTimeout>;
  return function (this: any, ...args: Parameters<T>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), ms);
  } as T;
}

export function getTimeAgo(timestamp: number): string {
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const daysDifference = Math.round((timestamp - Date.now()) / (1000 * 60 * 60 * 24));
  
  if (daysDifference === 0) return 'today';
  if (daysDifference === -1) return 'yesterday';
  
  if (Math.abs(daysDifference) < 7) {
    return rtf.format(daysDifference, 'day');
  }
  
  const weeks = Math.round(daysDifference / 7);
  if (Math.abs(weeks) < 4) {
    return rtf.format(weeks, 'week');
  }
  
  const months = Math.round(daysDifference / 30);
  return rtf.format(months, 'month');
}

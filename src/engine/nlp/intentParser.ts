import { SupportedLanguage, ParsedCommand, ParsedItem, SearchFilters, Intent } from '../../types';
import { getIntentPatterns, getQuantityPatterns, UNITS, PRICE_PATTERN } from './patterns';
import { getStopWords, getConjunctions } from './multilingual';

export function extractItemName(text: string, lang: SupportedLanguage): string {
  let name = text.trim();
  const stopWords = getStopWords(lang);
  
  // Remove trailing "from my list" or "de mi lista"
  name = name.replace(/(?:from\s+(?:my\s+)?list|de\s+(?:mi\s+)?lista)$/i, '').trim();

  // Remove stop words from start and end
  const words = name.split(/\s+/);
  while (words.length > 0 && stopWords.includes(words[0].toLowerCase())) {
    words.shift();
  }
  while (words.length > 0 && stopWords.includes(words[words.length - 1].toLowerCase())) {
    words.pop();
  }

  return words.join(' ');
}

export function parseCommand(input: string, lang: SupportedLanguage): ParsedCommand {
  const raw = input;
  const normalizedInput = input.toLowerCase().trim();
  
  if (!normalizedInput) {
    return { intent: 'UNKNOWN', items: [], raw };
  }

  const intentPatterns = getIntentPatterns(lang);
  let matchedIntent: Intent = 'UNKNOWN';
  let remainder = normalizedInput;

  // Match intent
  for (const { intent, patterns } of intentPatterns) {
    for (const pattern of patterns) {
      const match = normalizedInput.match(pattern);
      if (match) {
        matchedIntent = intent as Intent;
        remainder = normalizedInput.replace(pattern, '').trim();
        break;
      }
    }
    if (matchedIntent !== 'UNKNOWN') break;
  }

  if (matchedIntent === 'UNKNOWN') {
    return { intent: 'UNKNOWN', items: [], raw };
  }

  const items: ParsedItem[] = [];
  let filters: SearchFilters | undefined;

  // Handle SEARCH and CLEAR separately if needed
  if (matchedIntent === 'CLEAR') {
    return { intent: 'CLEAR', items: [], raw };
  }

  if (matchedIntent === 'SEARCH') {
    filters = {};
    const priceMatch = remainder.match(PRICE_PATTERN);
    if (priceMatch) {
      filters.priceMax = parseFloat(priceMatch[1]);
      remainder = remainder.replace(PRICE_PATTERN, '').trim();
    }
    if (remainder.includes('organic')) {
      filters.organic = true;
      remainder = remainder.replace(/\borganic\b/i, '').trim();
    }
    
    // Extract brand using BRAND_KEYWORDS
    const brandKeywords = ['brand', 'by', 'from', 'made by'];
    for (const keyword of brandKeywords) {
       const regex = new RegExp(`\\b${keyword}\\s+([a-zA-Z0-9]+)`, 'i');
       const match = remainder.match(regex);
       if (match) {
         filters.brand = match[1];
         remainder = remainder.replace(regex, '').trim();
         break;
       }
    }
  }

  // Handle MODIFY X to Y
  if (matchedIntent === 'MODIFY') {
    const parts = remainder.split(/\s+to\s+/i);
    if (parts.length === 2) {
      // For simplicity, just return the parsed 'Y' as the new item representation.
      // A more robust implementation would differentiate old vs new item.
      remainder = parts[1];
    }
  }

  // Split on conjunctions
  const conjunctions = getConjunctions(lang);
  const regexConjunctions = new RegExp(`\\s+(?:${conjunctions.join('|')})\\s+`, 'i');
  
  // Also split by commas
  const itemParts = remainder.split(/,|\s+(?:and|y|और)\s+/i).map(s => s.trim()).filter(Boolean);

  const quantityPatterns = getQuantityPatterns(lang);

  for (const part of itemParts) {
    let quantity = 1;
    let unit = 'pcs';
    let itemNameText = part;

    // Parse quantity
    for (const qp of quantityPatterns) {
      const match = itemNameText.match(qp.pattern);
      if (match) {
        quantity = parseInt(match[qp.quantityGroup], 10);
        if (qp.unitGroup && match[qp.unitGroup]) {
          const rawUnit = match[qp.unitGroup].toLowerCase();
          unit = UNITS[rawUnit] || rawUnit;
        }
        itemNameText = itemNameText.replace(qp.pattern, '').trim();
        break;
      }
    }

    const name = extractItemName(itemNameText, lang);
    if (name) {
      items.push({ name, quantity, unit });
    }
  }

  return { intent: matchedIntent, items, filters, raw };
}

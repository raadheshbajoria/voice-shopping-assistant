import { Category, ProductInfo } from '../../types';
import { PRODUCTS } from '../../data/products';
import { fuzzyMatch } from '../../utils/helpers';

export function findProduct(itemName: string): ProductInfo | null {
  const normalizedName = itemName.toLowerCase().trim();
  
  // Exact match
  const exactMatch = PRODUCTS.find(p => p.name.toLowerCase() === normalizedName);
  if (exactMatch) return exactMatch;

  // Fuzzy match
  let bestMatch: ProductInfo | null = null;
  let bestScore = 0;

  for (const product of PRODUCTS) {
    const score = fuzzyMatch(normalizedName, product.name.toLowerCase());
    if (score > bestScore && score >= 0.7) {
      bestScore = score;
      bestMatch = product;
    }
  }

  return bestMatch;
}

export function categorizeItem(itemName: string): Category {
  const product = findProduct(itemName);
  return product ? product.category : 'other';
}

import { SearchFilters, ProductInfo, Category } from '../../types';
import { PRODUCTS } from '../../data/products';
import { fuzzyMatch } from '../../utils/helpers';

export function searchProducts(query: string, filters?: SearchFilters): ProductInfo[] {
  const normalizedQuery = query.toLowerCase().trim();
  
  const scoredProducts = PRODUCTS.map(product => {
    let score = 0;
    const nameLower = product.name.toLowerCase();
    
    if (nameLower === normalizedQuery) {
      score = 100;
    } else if (nameLower.includes(normalizedQuery)) {
      score = 80;
    } else {
      score = fuzzyMatch(normalizedQuery, nameLower) * 100;
    }

    if (score < 50 && product.keywords) {
      const keywordMatch = product.keywords.some(kw => kw.toLowerCase().includes(normalizedQuery));
      if (keywordMatch) score = Math.max(score, 60);
    }

    return { product, score };
  });

  let results = scoredProducts.filter(p => p.score > 40).sort((a, b) => b.score - a.score).map(p => p.product);

  if (filters) {
    if (filters.category) {
      results = results.filter(p => p.category === filters.category);
    }
    if (filters.organic) {
      results = results.filter(p => p.organic === filters.organic);
    }
    if (filters.brand) {
      results = results.filter(p => p.brand?.toLowerCase() === filters.brand?.toLowerCase());
    }
    if (filters.priceMax !== undefined) {
      results = results.filter(p => p.priceRange && p.priceRange.min <= (filters.priceMax as number));
    }
    if (filters.priceMin !== undefined) {
      results = results.filter(p => p.priceRange && p.priceRange.max >= (filters.priceMin as number));
    }
  }

  return results.slice(0, 20);
}

export function getProductsByCategory(category: Category): ProductInfo[] {
  return PRODUCTS.filter(p => p.category === category);
}

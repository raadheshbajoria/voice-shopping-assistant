import { useContext } from 'react';
import { ShoppingContext, ShoppingContextType } from '../context/ShoppingContext';

export function useShoppingList(): ShoppingContextType {
  const context = useContext(ShoppingContext);
  if (context === undefined) {
    throw new Error('useShoppingList must be used within a ShoppingProvider');
  }
  return context;
}

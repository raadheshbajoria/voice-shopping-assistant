import React, { createContext, useReducer, useEffect, ReactNode } from 'react';
import { ShoppingItem, ShoppingHistoryEntry, Category } from '../types';
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/storage';
import { generateId } from '../utils/helpers';
import { categorizeItem } from '../engine/categories/categorizer';

interface ShoppingState {
  items: ShoppingItem[];
  history: ShoppingHistoryEntry[];
}

export interface ShoppingContextType extends ShoppingState {
  addItem: (name: string, quantity: number, unit: string, category?: Category, brand?: string) => void;
  removeItem: (id: string) => void;
  modifyItem: (id: string, updates: Partial<ShoppingItem>) => void;
  toggleCheck: (id: string) => void;
  clearList: () => void;
  getByCategory: () => Record<Category, ShoppingItem[]>;
}

export const ShoppingContext = createContext<ShoppingContextType | undefined>(undefined);

type Action =
  | { type: 'LOAD'; payload: ShoppingState }
  | { type: 'ADD_ITEM'; payload: ShoppingItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'MODIFY_ITEM'; payload: { id: string; updates: Partial<ShoppingItem> } }
  | { type: 'TOGGLE_CHECK'; payload: string }
  | { type: 'CLEAR_LIST' };

const initialState: ShoppingState = {
  items: [],
  history: []
};

function shoppingReducer(state: ShoppingState, action: Action): ShoppingState {
  switch (action.type) {
    case 'LOAD':
      return action.payload;
    case 'ADD_ITEM': {
      const newItem = action.payload;
      const historyEntry: ShoppingHistoryEntry = {
        item: newItem.name,
        category: newItem.category,
        addedAt: newItem.addedAt,
        quantity: newItem.quantity
      };
      return {
        ...state,
        items: [...state.items, newItem],
        history: [...state.history, historyEntry]
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    case 'MODIFY_ITEM':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id ? { ...item, ...action.payload.updates } : item
        )
      };
    case 'TOGGLE_CHECK':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload ? { ...item, checked: !item.checked } : item
        )
      };
    case 'CLEAR_LIST':
      return {
        ...state,
        items: []
      };
    default:
      return state;
  }
}

export function ShoppingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(shoppingReducer, initialState);

  useEffect(() => {
    const loadedState = loadFromStorage<ShoppingState>(STORAGE_KEYS.SHOPPING_STATE, initialState);
    dispatch({ type: 'LOAD', payload: loadedState });
  }, []);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SHOPPING_STATE, state);
  }, [state]);

  const addItem = (name: string, quantity: number, unit: string, category?: Category, brand?: string) => {
    const resolvedCategory = category || categorizeItem(name);
    const newItem: ShoppingItem = {
      id: generateId(),
      name,
      quantity,
      unit,
      category: resolvedCategory,
      checked: false,
      addedAt: Date.now(),
      brand
    };
    dispatch({ type: 'ADD_ITEM', payload: newItem });
  };

  const removeItem = (id: string) => dispatch({ type: 'REMOVE_ITEM', payload: id });
  
  const modifyItem = (id: string, updates: Partial<ShoppingItem>) => dispatch({ type: 'MODIFY_ITEM', payload: { id, updates } });
  
  const toggleCheck = (id: string) => dispatch({ type: 'TOGGLE_CHECK', payload: id });
  
  const clearList = () => dispatch({ type: 'CLEAR_LIST' });

  const getByCategory = () => {
    return state.items.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    }, {} as Record<Category, ShoppingItem[]>);
  };

  const value: ShoppingContextType = {
    ...state,
    addItem,
    removeItem,
    modifyItem,
    toggleCheck,
    clearList,
    getByCategory
  };

  return <ShoppingContext.Provider value={value}>{children}</ShoppingContext.Provider>;
}

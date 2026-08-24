export const STORAGE_KEYS = {
  SHOPPING_LIST: 'voice_assistant_shopping_list',
  SHOPPING_HISTORY: 'voice_assistant_shopping_history',
  SHOPPING_STATE: 'voice_assistant_shopping_state',
  LANGUAGE: 'voice_assistant_language',
  THEME: 'voice_assistant_theme',
} as const;

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (error) {
    console.warn(`Error reading localStorage key "${key}":`, error);
    return fallback;
  }
}

export function saveToStorage<T>(key: string, data: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.warn(`Error setting localStorage key "${key}":`, error);
  }
}

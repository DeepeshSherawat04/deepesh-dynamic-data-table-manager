// utils/storage.ts

/**
 * Generic localStorage utility for persisting application state
 */

export const STORAGE_KEYS = {
  COLUMN_VISIBILITY: 'table_column_visibility',
  COLUMN_ORDER: 'table_column_order',
  THEME_MODE: 'app_theme_mode',
  PAGE_SIZE: 'table_page_size',
  CUSTOM_COLUMNS: 'table_custom_columns',
} as const;

/**
 * Save data to localStorage
 * @param key - Storage key
 * @param value - Value to store (will be JSON stringified)
 */
export const saveToStorage = <T>(key: string, value: T): void => {
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
  } catch (error) {
    console.error(`Error saving to localStorage with key "${key}":`, error);
  }
};

/**
 * Load data from localStorage
 * @param key - Storage key
 * @param defaultValue - Default value if key doesn't exist
 * @returns Parsed value or default value
 */
export const loadFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const serialized = localStorage.getItem(key);
    if (serialized === null) {
      return defaultValue;
    }
    return JSON.parse(serialized) as T;
  } catch (error) {
    console.error(`Error loading from localStorage with key "${key}":`, error);
    return defaultValue;
  }
};

/**
 * Remove item from localStorage
 * @param key - Storage key
 */
export const removeFromStorage = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing from localStorage with key "${key}":`, error);
  }
};

/**
 * Clear all items from localStorage
 */
export const clearStorage = (): void => {
  try {
    localStorage.clear();
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};

/**
 * Check if a key exists in localStorage
 * @param key - Storage key
 * @returns boolean indicating if key exists
 */
export const storageHasKey = (key: string): boolean => {
  try {
    return localStorage.getItem(key) !== null;
  } catch (error) {
    console.error(`Error checking localStorage for key "${key}":`, error);
    return false;
  }
};

/**
 * Save column visibility preferences
 * @param visibility - Object mapping column IDs to visibility boolean
 */
export const saveColumnVisibility = (visibility: Record<string, boolean>): void => {
  saveToStorage(STORAGE_KEYS.COLUMN_VISIBILITY, visibility);
};

/**
 * Load column visibility preferences
 * @param defaultVisibility - Default visibility settings
 * @returns Column visibility settings
 */
export const loadColumnVisibility = (
  defaultVisibility: Record<string, boolean>
): Record<string, boolean> => {
  return loadFromStorage(STORAGE_KEYS.COLUMN_VISIBILITY, defaultVisibility);
};

/**
 * Save column order preferences
 * @param order - Array of column IDs in display order
 */
export const saveColumnOrder = (order: string[]): void => {
  saveToStorage(STORAGE_KEYS.COLUMN_ORDER, order);
};

/**
 * Load column order preferences
 * @param defaultOrder - Default column order
 * @returns Column order array
 */
export const loadColumnOrder = (defaultOrder: string[]): string[] => {
  return loadFromStorage(STORAGE_KEYS.COLUMN_ORDER, defaultOrder);
};

/**
 * Save custom columns added by user
 * @param columns - Array of custom column definitions
 */
export const saveCustomColumns = (columns: Array<{ id: string; label: string }>): void => {
  saveToStorage(STORAGE_KEYS.CUSTOM_COLUMNS, columns);
};

/**
 * Load custom columns
 * @returns Array of custom column definitions
 */
export const loadCustomColumns = (): Array<{ id: string; label: string }> => {
  return loadFromStorage(STORAGE_KEYS.CUSTOM_COLUMNS, []);
};

/**
 * Save theme mode preference
 * @param mode - 'light' or 'dark'
 */
export const saveThemeMode = (mode: 'light' | 'dark'): void => {
  saveToStorage(STORAGE_KEYS.THEME_MODE, mode);
};

/**
 * Load theme mode preference
 * @returns Theme mode ('light' or 'dark')
 */
export const loadThemeMode = (): 'light' | 'dark' => {
  return loadFromStorage(STORAGE_KEYS.THEME_MODE, 'light');
};

/**
 * Save page size preference
 * @param size - Number of rows per page
 */
export const savePageSize = (size: number): void => {
  saveToStorage(STORAGE_KEYS.PAGE_SIZE, size);
};

/**
 * Load page size preference
 * @returns Number of rows per page
 */
export const loadPageSize = (): number => {
  return loadFromStorage(STORAGE_KEYS.PAGE_SIZE, 10);
};

/**
 * Reset all table-related preferences
 */
export const resetTablePreferences = (): void => {
  removeFromStorage(STORAGE_KEYS.COLUMN_VISIBILITY);
  removeFromStorage(STORAGE_KEYS.COLUMN_ORDER);
  removeFromStorage(STORAGE_KEYS.PAGE_SIZE);
  removeFromStorage(STORAGE_KEYS.CUSTOM_COLUMNS);
};

/**
 * Export all preferences as JSON (for backup/sharing)
 * @returns JSON string of all preferences
 */
export const exportPreferences = (): string => {
  const preferences = {
    columnVisibility: loadFromStorage(STORAGE_KEYS.COLUMN_VISIBILITY, {}),
    columnOrder: loadFromStorage(STORAGE_KEYS.COLUMN_ORDER, []),
    customColumns: loadFromStorage(STORAGE_KEYS.CUSTOM_COLUMNS, []),
    themeMode: loadFromStorage(STORAGE_KEYS.THEME_MODE, 'light'),
    pageSize: loadFromStorage(STORAGE_KEYS.PAGE_SIZE, 10),
  };
  return JSON.stringify(preferences, null, 2);
};

/**
 * Import preferences from JSON string
 * @param json - JSON string containing preferences
 * @returns boolean indicating success
 */
export const importPreferences = (json: string): boolean => {
  try {
    const preferences = JSON.parse(json);
    
    if (preferences.columnVisibility) {
      saveColumnVisibility(preferences.columnVisibility);
    }
    if (preferences.columnOrder) {
      saveColumnOrder(preferences.columnOrder);
    }
    if (preferences.customColumns) {
      saveCustomColumns(preferences.customColumns);
    }
    if (preferences.themeMode) {
      saveThemeMode(preferences.themeMode);
    }
    if (preferences.pageSize) {
      savePageSize(preferences.pageSize);
    }
    
    return true;
  } catch (error) {
    console.error('Error importing preferences:', error);
    return false;
  }
};
import type { BlockId, PageId, DatabaseId } from '@/types';

// Generate unique IDs
export const generateId = (): string => {
  return crypto.randomUUID();
};

// Brand ID creators
export const createBlockId = (id?: string): BlockId => {
  return (id || generateId()) as BlockId;
};

export const createPageId = (id?: string): PageId => {
  return (id || generateId()) as PageId;
};

export const createDatabaseId = (id?: string): DatabaseId => {
  return (id || generateId()) as DatabaseId;
};

// Debounce utility
export const debounce = <T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Throttle utility
export const throttle = <T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Class name utility (simple version of clsx)
export const cn = (
  ...classes: (string | undefined | null | false)[]
): string => {
  return classes.filter(Boolean).join(' ');
};

// Check if running in browser
export const isBrowser = typeof window !== 'undefined';

// Local storage helpers
export const getLocalStorageItem = (key: string): string | null => {
  if (!isBrowser) return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const setLocalStorageItem = (key: string, value: string): void => {
  if (!isBrowser) return;
  try {
    localStorage.setItem(key, value);
  } catch {
    // Silently fail
  }
};

// Format date utilities
export const formatDate = (
  date: Date,
  format: 'relative' | 'date' | 'datetime' = 'relative'
): string => {
  if (format === 'relative') {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    if (days < 365) return `${Math.floor(days / 30)} months ago`;
    return `${Math.floor(days / 365)} years ago`;
  }

  if (format === 'date') {
    return date.toLocaleDateString();
  }

  return date.toLocaleString();
};

// Deep clone utility
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};

// Array move utility
export const arrayMove = <T>(array: T[], from: number, to: number): T[] => {
  const newArray = [...array];
  const item = newArray.splice(from, 1)[0];
  newArray.splice(to, 0, item);
  return newArray;
};

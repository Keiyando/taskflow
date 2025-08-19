import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { PageId, createPageId } from '../types';

/**
 * Simplified state for testing
 */
interface SimpleBlockState {
  pages: Map<PageId, { id: PageId; title: string; emoji?: string }>;
  currentPageId: PageId | null;
  isLoading: boolean;
}

/**
 * Simplified actions for testing
 */
interface SimpleBlockActions {
  createPage: (title: string, emoji?: string) => PageId;
  setCurrentPage: (pageId: PageId) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
}

/**
 * Generate unique ID
 */
const generateId = (): string => {
  return crypto.randomUUID();
};

/**
 * Initial state
 */
const initialState: SimpleBlockState = {
  pages: new Map(),
  currentPageId: null,
  isLoading: false,
};

/**
 * Simple block store for testing
 */
export const useSimpleBlockStore = create<
  SimpleBlockState & SimpleBlockActions
>()(
  devtools(
    persist(
      set => ({
        ...initialState,

        createPage: (title: string, emoji?: string) => {
          const pageId = createPageId(generateId());

          set(state => ({
            ...state,
            pages: new Map([
              ...state.pages,
              [pageId, { id: pageId, title, emoji }],
            ]),
            currentPageId: state.currentPageId || pageId,
          }));

          return pageId;
        },

        setCurrentPage: (pageId: PageId) => {
          set(state => ({
            ...state,
            currentPageId: pageId,
          }));
        },

        setLoading: (loading: boolean) => {
          set(state => ({
            ...state,
            isLoading: loading,
          }));
        },

        reset: () => {
          set(() => ({ ...initialState }));
        },
      }),
      {
        name: 'block-store',
        storage: {
          getItem: key => {
            const value = localStorage.getItem(key);
            if (!value) return null;

            try {
              const parsed = JSON.parse(value);
              // Convert pages array back to Map
              if (parsed.state && parsed.state.pages) {
                parsed.state.pages = new Map(parsed.state.pages);
              }
              return parsed;
            } catch {
              return null;
            }
          },
          setItem: (key, value) => {
            try {
              // Convert Map to array for serialization
              const serializable = {
                ...value,
                state: {
                  ...value.state,
                  pages: Array.from(value.state.pages.entries()),
                },
              };
              localStorage.setItem(key, JSON.stringify(serializable));
            } catch (error) {
              console.error('Failed to save to localStorage:', error);
            }
          },
          removeItem: key => localStorage.removeItem(key),
        },
      }
    ),
    {
      name: 'block-store-devtools',
    }
  )
);

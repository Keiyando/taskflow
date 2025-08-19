import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

/**
 * Theme types
 */
export type Theme = 'light' | 'dark' | 'system';

/**
 * Notification interface
 */
interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

/**
 * Simplified UI state
 */
interface SimpleUIState {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  notifications: Notification[];
  sidebarOpen: boolean;
}

/**
 * Simplified UI actions
 */
interface SimpleUIActions {
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  toggleSidebar: () => void;
  reset: () => void;
}

/**
 * Generate notification ID
 */
const generateNotificationId = (): string => {
  return `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Initial state
 */
const initialState: SimpleUIState = {
  theme: 'system',
  resolvedTheme: 'light',
  notifications: [],
  sidebarOpen: true,
};

/**
 * Simple UI store for testing
 */
export const useSimpleUIStore = create<SimpleUIState & SimpleUIActions>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        setTheme: (theme: Theme) => {
          set(state => {
            const resolvedTheme =
              theme === 'system'
                ? window.matchMedia('(prefers-color-scheme: dark)').matches
                  ? 'dark'
                  : 'light'
                : theme;

            return {
              ...state,
              theme,
              resolvedTheme,
            };
          });
        },

        toggleTheme: () => {
          const currentResolvedTheme = get().resolvedTheme;
          const newTheme = currentResolvedTheme === 'light' ? 'dark' : 'light';
          get().setTheme(newTheme);
        },

        addNotification: (notification: Omit<Notification, 'id'>) => {
          const id = generateNotificationId();

          set(state => ({
            ...state,
            notifications: [
              { id, ...notification },
              ...state.notifications,
            ].slice(0, 5), // Keep max 5 notifications
          }));

          // Auto-remove after duration
          if (notification.duration && notification.duration > 0) {
            setTimeout(() => {
              get().removeNotification(id);
            }, notification.duration);
          }
        },

        removeNotification: (id: string) => {
          set(state => ({
            ...state,
            notifications: state.notifications.filter(n => n.id !== id),
          }));
        },

        toggleSidebar: () => {
          set(state => ({
            ...state,
            sidebarOpen: !state.sidebarOpen,
          }));
        },

        reset: () => {
          set(() => ({ ...initialState }));
        },
      }),
      {
        name: 'ui-store',
        partialize: state => ({
          theme: state.theme,
          resolvedTheme: state.resolvedTheme,
          sidebarOpen: state.sidebarOpen,
        }),
      }
    ),
    {
      name: 'ui-store-devtools',
    }
  )
);

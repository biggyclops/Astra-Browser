import { create } from 'zustand';
import { Tab, Bookmark, HistoryItem } from '../../shared/types';

interface BrowserStore {
  tabs: Tab[];
  activeTabId: string | null;
  bookmarks: Bookmark[];
  history: HistoryItem[];
  isLoading: boolean;
  isIncognito: boolean;
  isDistractionFree: boolean;
  
  // Tab actions
  loadTabs: () => Promise<void>;
  createTab: (url?: string) => Promise<string>;
  closeTab: (tabId: string) => Promise<void>;
  switchTab: (tabId: string) => Promise<void>;
  navigateTab: (tabId: string, url: string) => Promise<void>;
  goBack: (tabId: string) => Promise<void>;
  goForward: (tabId: string) => Promise<void>;
  reloadTab: (tabId: string) => Promise<void>;
  updateTab: (tabId: string, updates: Partial<Tab>) => void;
  
  // Bookmarks
  loadBookmarks: () => Promise<void>;
  addBookmark: (bookmark: Omit<Bookmark, 'id' | 'dateAdded'>) => Promise<void>;
  removeBookmark: (bookmarkId: string) => Promise<void>;
  
  // History
  loadHistory: (limit?: number) => Promise<void>;
  addHistory: (item: Omit<HistoryItem, 'id' | 'visitCount' | 'lastVisitTime'>) => Promise<void>;
  clearHistory: () => Promise<void>;
  
  // Modes
  setIncognito: (enabled: boolean) => void;
  setDistractionFree: (enabled: boolean) => void;
}

export const useBrowserStore = create<BrowserStore>((set, get) => ({
  tabs: [],
  activeTabId: null,
  bookmarks: [],
  history: [],
  isLoading: false,
  isIncognito: false,
  isDistractionFree: false,

  loadTabs: async () => {
    try {
      const tabs = await window.electronAPI.getTabs();
      const activeTab = tabs.find(t => t.isActive) || tabs[0];
      set({ tabs, activeTabId: activeTab?.id || null });
    } catch (error) {
      console.error('Failed to load tabs:', error);
    }
  },

  createTab: async (url = 'about:blank') => {
    try {
      const tabId = await window.electronAPI.createTab(url);
      await get().loadTabs();
      return tabId;
    } catch (error) {
      console.error('Failed to create tab:', error);
      throw error;
    }
  },

  closeTab: async (tabId) => {
    try {
      await window.electronAPI.closeTab(tabId);
      await get().loadTabs();
    } catch (error) {
      console.error('Failed to close tab:', error);
    }
  },

  switchTab: async (tabId) => {
    try {
      await window.electronAPI.switchTab(tabId);
      await get().loadTabs();
    } catch (error) {
      console.error('Failed to switch tab:', error);
    }
  },

  navigateTab: async (tabId, url) => {
    try {
      await window.electronAPI.navigate(tabId, url);
      await get().loadTabs();
    } catch (error) {
      console.error('Failed to navigate:', error);
    }
  },

  goBack: async (tabId) => {
    try {
      await window.electronAPI.goBack(tabId);
      await get().loadTabs();
    } catch (error) {
      console.error('Failed to go back:', error);
    }
  },

  goForward: async (tabId) => {
    try {
      await window.electronAPI.goForward(tabId);
      await get().loadTabs();
    } catch (error) {
      console.error('Failed to go forward:', error);
    }
  },

  reloadTab: async (tabId) => {
    try {
      await window.electronAPI.reload(tabId);
      await get().loadTabs();
    } catch (error) {
      console.error('Failed to reload:', error);
    }
  },

  updateTab: (tabId, updates) => {
    const { tabs } = get();
    const updated = tabs.map(t => t.id === tabId ? { ...t, ...updates } : t);
    set({ tabs: updated });
  },

  loadBookmarks: async () => {
    try {
      const bookmarks = await window.electronAPI.getBookmarks();
      set({ bookmarks });
    } catch (error) {
      console.error('Failed to load bookmarks:', error);
    }
  },

  addBookmark: async (bookmark) => {
    try {
      await window.electronAPI.addBookmark(bookmark);
      await get().loadBookmarks();
    } catch (error) {
      console.error('Failed to add bookmark:', error);
    }
  },

  removeBookmark: async (bookmarkId) => {
    try {
      await window.electronAPI.removeBookmark(bookmarkId);
      await get().loadBookmarks();
    } catch (error) {
      console.error('Failed to remove bookmark:', error);
    }
  },

  loadHistory: async (limit) => {
    try {
      const history = await window.electronAPI.getHistory(limit);
      set({ history });
    } catch (error) {
      console.error('Failed to load history:', error);
    }
  },

  addHistory: async (item) => {
    try {
      await window.electronAPI.addHistory(item);
    } catch (error) {
      console.error('Failed to add history:', error);
    }
  },

  clearHistory: async () => {
    try {
      await window.electronAPI.clearHistory();
      set({ history: [] });
    } catch (error) {
      console.error('Failed to clear history:', error);
    }
  },

  setIncognito: (enabled) => {
    set({ isIncognito: enabled });
  },

  setDistractionFree: (enabled) => {
    set({ isDistractionFree: enabled });
  },
}));

import { IPC_CHANNELS } from '../shared/constants';
import { Tab, Bookmark, HistoryItem, Settings, Profile } from '../shared/types';

declare global {
  interface Window {
    electronAPI: {
      // Browser
      navigate: (tabId: string, url: string) => Promise<void>;
      goBack: (tabId: string) => Promise<void>;
      goForward: (tabId: string) => Promise<void>;
      reload: (tabId: string) => Promise<void>;
      createTab: (url: string) => Promise<string>;
      closeTab: (tabId: string) => Promise<void>;
      switchTab: (tabId: string) => Promise<void>;
      getTabs: () => Promise<Tab[]>;
      
      // Bookmarks
      addBookmark: (bookmark: Omit<Bookmark, 'id' | 'dateAdded'>) => Promise<Bookmark>;
      removeBookmark: (bookmarkId: string) => Promise<void>;
      getBookmarks: () => Promise<Bookmark[]>;
      
      // History
      addHistory: (item: Omit<HistoryItem, 'id' | 'visitCount' | 'lastVisitTime'>) => Promise<HistoryItem>;
      getHistory: (limit?: number) => Promise<HistoryItem[]>;
      clearHistory: () => Promise<void>;
      
      // Settings
      getSettings: () => Promise<Settings>;
      updateSettings: (updates: Partial<Settings>) => Promise<Settings>;
      
      // Profiles
      getProfiles: () => Promise<Profile[]>;
      createProfile: (name: string, settings?: Settings) => Promise<Profile>;
      deleteProfile: (profileId: string) => Promise<void>;
      switchProfile: (profileId: string) => Promise<Profile>;
      getCurrentProfile: () => Promise<Profile>;
      
      // Ollama
      askOllama: (query: string, context?: any) => Promise<string>;
      trackActivity: (activity: any) => Promise<void>;
      getContext: (url?: string) => Promise<any>;
      getOllamaModels: () => Promise<Array<{ name: string; size: number }>>;
      
      // Listeners
      on: (channel: string, callback: (...args: any[]) => void) => void;
      off: (channel: string, callback: (...args: any[]) => void) => void;
    };
  }
}

// WebView element type
declare namespace JSX {
  interface IntrinsicElements {
    webview: React.DetailedHTMLProps<React.WebViewHTMLAttributes<HTMLWebViewElement>, HTMLWebViewElement>;
  }
}

export {};

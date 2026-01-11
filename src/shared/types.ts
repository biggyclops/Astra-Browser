export interface Tab {
  id: string;
  url: string;
  title: string;
  favicon?: string;
  isLoading: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  isActive: boolean;
}

export interface Bookmark {
  id: string;
  url: string;
  title: string;
  favicon?: string;
  dateAdded: number;
  folder?: string;
}

export interface HistoryItem {
  id: string;
  url: string;
  title: string;
  visitCount: number;
  lastVisitTime: number;
  typedCount?: number;
}

export interface Settings {
  theme: {
    accentColor: string;
    darkMode: boolean;
    backgroundAnimation: 'starfield' | 'grid' | 'none';
  };
  layout: {
    searchBarPosition: 'top' | 'center';
    searchBarVisible: boolean;
    widgetsVisible: boolean;
    widgets: {
      weather: boolean;
      news: boolean;
      bookmarks: boolean;
    };
  };
  widgets: {
    weather: {
      enabled: boolean;
      apiKey?: string;
      location?: string;
    };
    news: {
      enabled: boolean;
      sources: string[];
    };
    bookmarks: {
      enabled: boolean;
      maxItems: number;
    };
  };
  search: {
    defaultEngine: 'google' | 'duckduckgo' | 'bing';
    customEngines?: Array<{
      name: string;
      url: string;
    }>;
  };
  adBlocking: {
    enabled: boolean;
  };
  ollama: {
    enabled: boolean;
    endpoint: string;
    model: string;
    activityTracking: boolean;
  };
}

export interface Profile {
  id: string;
  name: string;
  settings: Settings;
  createdAt: number;
  updatedAt: number;
}

export interface ActivityEvent {
  id: string;
  type: 'page_visit' | 'search' | 'bookmark' | 'navigation';
  url?: string;
  query?: string;
  timestamp: number;
  duration?: number;
  category?: 'tech' | 'coding' | 'news' | 'docs' | 'other';
}

export interface OllamaMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  context?: {
    url?: string;
    title?: string;
    pageType?: string;
  };
}

export interface OllamaChat {
  id: string;
  messages: OllamaMessage[];
  createdAt: number;
  updatedAt: number;
}

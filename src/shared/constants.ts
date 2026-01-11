export const DEFAULT_SETTINGS = {
  theme: {
    accentColor: '#00d9ff',
    darkMode: true,
    backgroundAnimation: 'starfield' as const,
  },
  layout: {
    searchBarPosition: 'center' as const,
    searchBarVisible: true,
    widgetsVisible: true,
    widgets: {
      weather: true,
      news: true,
      bookmarks: true,
    },
  },
  widgets: {
    weather: {
      enabled: true,
      location: 'New York',
    },
    news: {
      enabled: true,
      sources: [],
    },
    bookmarks: {
      enabled: true,
      maxItems: 10,
    },
  },
  search: {
    defaultEngine: 'google' as const,
  },
  adBlocking: {
    enabled: true,
  },
  ollama: {
    enabled: true,
    endpoint: 'http://localhost:11434',
    model: 'llama3.2',
    activityTracking: true,
  },
} as const;

export const SEARCH_ENGINES = {
  google: 'https://www.google.com/search?q=',
  duckduckgo: 'https://duckduckgo.com/?q=',
  bing: 'https://www.bing.com/search?q=',
} as const;

export const IPC_CHANNELS = {
  // Browser
  NAVIGATE: 'browser:navigate',
  GO_BACK: 'browser:go-back',
  GO_FORWARD: 'browser:go-forward',
  RELOAD: 'browser:reload',
  CREATE_TAB: 'browser:create-tab',
  CLOSE_TAB: 'browser:close-tab',
  SWITCH_TAB: 'browser:switch-tab',
  UPDATE_TAB: 'browser:update-tab',
  GET_TABS: 'browser:get-tabs',
  
  // Bookmarks
  ADD_BOOKMARK: 'bookmarks:add',
  REMOVE_BOOKMARK: 'bookmarks:remove',
  GET_BOOKMARKS: 'bookmarks:get',
  
  // History
  ADD_HISTORY: 'history:add',
  GET_HISTORY: 'history:get',
  CLEAR_HISTORY: 'history:clear',
  
  // Settings
  GET_SETTINGS: 'settings:get',
  UPDATE_SETTINGS: 'settings:update',
  
  // Profiles
  GET_PROFILES: 'profiles:get',
  CREATE_PROFILE: 'profiles:create',
  DELETE_PROFILE: 'profiles:delete',
  SWITCH_PROFILE: 'profiles:switch',
  GET_CURRENT_PROFILE: 'profiles:current',
  
  // Ollama
  OLLAMA_ASK: 'ollama:ask',
  OLLAMA_TRACK_ACTIVITY: 'ollama:track-activity',
  OLLAMA_GET_CONTEXT: 'ollama:get-context',
  OLLAMA_GET_MODELS: 'ollama:get-models',
  
  // Activity
  TRACK_ACTIVITY: 'activity:track',
  GET_ACTIVITY: 'activity:get',
} as const;

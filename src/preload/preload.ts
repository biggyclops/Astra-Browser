import { contextBridge, ipcRenderer } from 'electron';
import { IPC_CHANNELS } from '../shared/constants';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Browser
  navigate: (tabId: string, url: string) => ipcRenderer.invoke(IPC_CHANNELS.NAVIGATE, tabId, url),
  goBack: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.GO_BACK, tabId),
  goForward: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.GO_FORWARD, tabId),
  reload: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.RELOAD, tabId),
  createTab: (url: string) => ipcRenderer.invoke(IPC_CHANNELS.CREATE_TAB, url),
  closeTab: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.CLOSE_TAB, tabId),
  switchTab: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.SWITCH_TAB, tabId),
  getTabs: () => ipcRenderer.invoke(IPC_CHANNELS.GET_TABS),
  
  // Bookmarks
  addBookmark: (bookmark: any) => ipcRenderer.invoke(IPC_CHANNELS.ADD_BOOKMARK, bookmark),
  removeBookmark: (bookmarkId: string) => ipcRenderer.invoke(IPC_CHANNELS.REMOVE_BOOKMARK, bookmarkId),
  getBookmarks: () => ipcRenderer.invoke(IPC_CHANNELS.GET_BOOKMARKS),
  
  // History
  addHistory: (item: any) => ipcRenderer.invoke(IPC_CHANNELS.ADD_HISTORY, item),
  getHistory: (limit?: number) => ipcRenderer.invoke(IPC_CHANNELS.GET_HISTORY, limit),
  clearHistory: () => ipcRenderer.invoke(IPC_CHANNELS.CLEAR_HISTORY),
  
  // Settings
  getSettings: () => ipcRenderer.invoke(IPC_CHANNELS.GET_SETTINGS),
  updateSettings: (updates: any) => ipcRenderer.invoke(IPC_CHANNELS.UPDATE_SETTINGS, updates),
  
  // Profiles
  getProfiles: () => ipcRenderer.invoke(IPC_CHANNELS.GET_PROFILES),
  createProfile: (name: string, settings?: any) => ipcRenderer.invoke(IPC_CHANNELS.CREATE_PROFILE, name, settings),
  deleteProfile: (profileId: string) => ipcRenderer.invoke(IPC_CHANNELS.DELETE_PROFILE, profileId),
  switchProfile: (profileId: string) => ipcRenderer.invoke(IPC_CHANNELS.SWITCH_PROFILE, profileId),
  getCurrentProfile: () => ipcRenderer.invoke(IPC_CHANNELS.GET_CURRENT_PROFILE),
  
  // Ollama
  askOllama: (query: string, context?: any) => ipcRenderer.invoke(IPC_CHANNELS.OLLAMA_ASK, query, context),
  trackActivity: (activity: any) => ipcRenderer.invoke(IPC_CHANNELS.TRACK_ACTIVITY, activity),
  getContext: (url?: string) => ipcRenderer.invoke(IPC_CHANNELS.OLLAMA_GET_CONTEXT, url),
  getOllamaModels: () => ipcRenderer.invoke(IPC_CHANNELS.OLLAMA_GET_MODELS),
  
  // Listeners
  on: (channel: string, callback: (...args: any[]) => void) => {
    const validChannels = Object.values(IPC_CHANNELS);
    if (validChannels.includes(channel as any)) {
      ipcRenderer.on(channel, (event, ...args) => callback(...args));
    }
  },
  off: (channel: string, callback: (...args: any[]) => void) => {
    ipcRenderer.removeListener(channel, callback);
  },
});

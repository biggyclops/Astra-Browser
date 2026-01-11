import { BrowserWindow, ipcMain } from 'electron';
import { IPC_CHANNELS } from '../shared/constants';
import { Tab } from '../shared/types';

// Tab management - tabs are managed in renderer, main process just handles IPC
const tabs = new Map<string, Tab>();
let activeTabId: string | null = null;
let tabCounter = 0;

export function createBrowserWindow(): BrowserWindow {
  const mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 800,
    minHeight: 600,
    frame: false,
    titleBarStyle: 'hidden',
    backgroundColor: '#0a0a0f',
    webPreferences: {
      preload: '.vite/build/preload.js',
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: true,
      webviewTag: true, // Enable webview tag for renderer
    },
  });

  return mainWindow;
}

// IPC Handlers - tabs are created/managed in renderer, these just coordinate
ipcMain.handle(IPC_CHANNELS.CREATE_TAB, (event, url: string = 'about:blank') => {
  const tabId = `tab-${++tabCounter}`;
  const tab: Tab = {
    id: tabId,
    url,
    title: 'New Tab',
    isLoading: true,
    canGoBack: false,
    canGoForward: false,
    isActive: true,
  };
  
  // Set previous active tab to inactive
  if (activeTabId) {
    const prevTab = tabs.get(activeTabId);
    if (prevTab) {
      prevTab.isActive = false;
      tabs.set(activeTabId, prevTab);
    }
  }
  
  tabs.set(tabId, tab);
  activeTabId = tabId;
  
  // Notify renderer
  const window = BrowserWindow.fromWebContents(event.sender);
  if (window) {
    window.webContents.send(IPC_CHANNELS.UPDATE_TAB, tab);
  }
  
  return tabId;
});

ipcMain.handle(IPC_CHANNELS.CLOSE_TAB, (event, tabId: string) => {
  tabs.delete(tabId);
  
  if (activeTabId === tabId) {
    const remainingTabs = Array.from(tabs.keys());
    if (remainingTabs.length > 0) {
      activeTabId = remainingTabs[remainingTabs.length - 1];
      const newActive = tabs.get(activeTabId);
      if (newActive) {
        newActive.isActive = true;
        tabs.set(activeTabId, newActive);
      }
    } else {
      activeTabId = null;
    }
  }
  
  // Notify renderer
  const window = BrowserWindow.fromWebContents(event.sender);
  if (window) {
    window.webContents.send(IPC_CHANNELS.UPDATE_TAB, { id: tabId, deleted: true });
  }
});

ipcMain.handle(IPC_CHANNELS.SWITCH_TAB, (event, tabId: string) => {
  if (activeTabId) {
    const prevTab = tabs.get(activeTabId);
    if (prevTab) {
      prevTab.isActive = false;
      tabs.set(activeTabId, prevTab);
    }
  }
  
  activeTabId = tabId;
  const tab = tabs.get(tabId);
  if (tab) {
    tab.isActive = true;
    tabs.set(tabId, tab);
    
    const window = BrowserWindow.fromWebContents(event.sender);
    if (window) {
      window.webContents.send(IPC_CHANNELS.UPDATE_TAB, tab);
    }
  }
});

ipcMain.handle(IPC_CHANNELS.NAVIGATE, (event, tabId: string, url: string) => {
  const tab = tabs.get(tabId);
  if (tab) {
    tab.url = url;
    tab.isLoading = true;
    tabs.set(tabId, tab);
    
    const window = BrowserWindow.fromWebContents(event.sender);
    if (window) {
      window.webContents.send(IPC_CHANNELS.UPDATE_TAB, tab);
    }
  }
});

ipcMain.handle(IPC_CHANNELS.GO_BACK, (event, tabId: string) => {
  // Navigation handled in renderer via webview
  const tab = tabs.get(tabId);
  if (tab) {
    tab.canGoBack = true; // Will be updated by renderer
    tabs.set(tabId, tab);
  }
});

ipcMain.handle(IPC_CHANNELS.GO_FORWARD, (event, tabId: string) => {
  // Navigation handled in renderer via webview
  const tab = tabs.get(tabId);
  if (tab) {
    tab.canGoForward = true; // Will be updated by renderer
    tabs.set(tabId, tab);
  }
});

ipcMain.handle(IPC_CHANNELS.RELOAD, (event, tabId: string) => {
  // Reload handled in renderer via webview
  const tab = tabs.get(tabId);
  if (tab) {
    tab.isLoading = true;
    tabs.set(tabId, tab);
  }
});

ipcMain.handle(IPC_CHANNELS.GET_TABS, () => {
  return Array.from(tabs.values());
});

// Listen for tab updates from renderer
ipcMain.on('tab:update', (event, tab: Tab) => {
  tabs.set(tab.id, tab);
});

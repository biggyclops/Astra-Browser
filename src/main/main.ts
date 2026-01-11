import { app, BrowserWindow, ipcMain } from 'electron';
import { createBrowserWindow } from './browser';
import { createMenu } from './menu';
import { setupAdBlocker } from './adblocker';
import { setupOllama } from './ollama';
import { setupActivityTracker } from './activityTracker';
import { setupSettings } from './settings';
import { setupProfiles } from './profiles';
import { setupBookmarks } from './bookmarks';
import { setupHistory } from './history';
import { setupExtensions } from './extensions';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = createBrowserWindow();
  
  // Load the renderer
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile('.vite/renderer/main_window/index.html');
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  return mainWindow;
}

app.whenReady().then(() => {
  createWindow();
  createMenu();
  setupAdBlocker();
  setupOllama();
  setupActivityTracker();
  setupSettings();
  setupProfiles();
  setupBookmarks();
  setupHistory();
  setupExtensions();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Handle IPC for getting main window
ipcMain.handle('get-main-window', () => {
  return mainWindow?.id;
});

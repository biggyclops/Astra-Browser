import { session, ipcMain } from 'electron';
import { IPC_CHANNELS } from '../shared/constants';

let adBlockingEnabled = true;

export function setupAdBlocker(): void {
  const filter = session.defaultSession.webRequest;

  filter.onBeforeRequest((details, callback) => {
    if (!adBlockingEnabled) {
      callback({});
      return;
    }

    const url = details.url.toLowerCase();
    
    // Basic ad blocking patterns
    const adPatterns = [
      /ads?[\/\.]/,
      /advertising/,
      /doubleclick/,
      /googleadservices/,
      /googlesyndication/,
      /adserver/,
      /adtech/,
      /adnxs/,
      /adsystem/,
      /\.ad[\/\.]/,
      /\/ads\//,
      /\/ad\//,
      /tracking/,
      /analytics/,
      /pixel/,
      /beacon/,
    ];

    const isAd = adPatterns.some(pattern => pattern.test(url));

    if (isAd) {
      callback({ cancel: true });
    } else {
      callback({});
    }
  });

  // IPC handler for toggling ad blocking
  ipcMain.handle('adblocker:toggle', (event, enabled: boolean) => {
    adBlockingEnabled = enabled;
    return adBlockingEnabled;
  });

  ipcMain.handle('adblocker:get-status', () => {
    return adBlockingEnabled;
  });
}

import { ipcMain } from 'electron';
import Store from 'electron-store';
import { IPC_CHANNELS } from '../shared/constants';
import { HistoryItem } from '../shared/types';

const historyStore = new Store<{ history: HistoryItem[] }>({
  name: 'history',
  defaults: {
    history: [],
  },
});

export function setupHistory(): void {
  // Add history item
  ipcMain.handle(IPC_CHANNELS.ADD_HISTORY, (event, item: Omit<HistoryItem, 'id' | 'visitCount' | 'lastVisitTime'>) => {
    const history = historyStore.get('history', []);
    
    // Check if URL already exists
    const existing = history.find(h => h.url === item.url);
    if (existing) {
      existing.visitCount++;
      existing.lastVisitTime = Date.now();
      existing.title = item.title;
      historyStore.set('history', history);
      return existing;
    }

    const newItem: HistoryItem = {
      ...item,
      id: `history-${Date.now()}`,
      visitCount: 1,
      lastVisitTime: Date.now(),
    };
    
    history.push(newItem);
    
    // Keep only last 5000 items
    if (history.length > 5000) {
      history.shift();
    }
    
    historyStore.set('history', history);
    return newItem;
  });

  // Get history
  ipcMain.handle(IPC_CHANNELS.GET_HISTORY, (event, limit = 100) => {
    const history = historyStore.get('history', []);
    return history
      .sort((a, b) => b.lastVisitTime - a.lastVisitTime)
      .slice(0, limit);
  });

  // Clear history
  ipcMain.handle(IPC_CHANNELS.CLEAR_HISTORY, () => {
    historyStore.set('history', []);
  });
}

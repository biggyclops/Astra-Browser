import { ipcMain } from 'electron';
import Store from 'electron-store';
import { IPC_CHANNELS } from '../shared/constants';
import { Bookmark } from '../shared/types';

const bookmarksStore = new Store<{ bookmarks: Bookmark[] }>({
  name: 'bookmarks',
  defaults: {
    bookmarks: [],
  },
});

export function setupBookmarks(): void {
  // Get bookmarks
  ipcMain.handle(IPC_CHANNELS.GET_BOOKMARKS, () => {
    return bookmarksStore.get('bookmarks', []);
  });

  // Add bookmark
  ipcMain.handle(IPC_CHANNELS.ADD_BOOKMARK, (event, bookmark: Omit<Bookmark, 'id' | 'dateAdded'>) => {
    const bookmarks = bookmarksStore.get('bookmarks', []);
    
    // Check if bookmark already exists
    const existing = bookmarks.find(b => b.url === bookmark.url);
    if (existing) {
      return existing;
    }

    const newBookmark: Bookmark = {
      ...bookmark,
      id: `bookmark-${Date.now()}`,
      dateAdded: Date.now(),
    };
    
    bookmarks.push(newBookmark);
    bookmarksStore.set('bookmarks', bookmarks);
    return newBookmark;
  });

  // Remove bookmark
  ipcMain.handle(IPC_CHANNELS.REMOVE_BOOKMARK, (event, bookmarkId: string) => {
    const bookmarks = bookmarksStore.get('bookmarks', []);
    const filtered = bookmarks.filter(b => b.id !== bookmarkId);
    bookmarksStore.set('bookmarks', filtered);
  });
}

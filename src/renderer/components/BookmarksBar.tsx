import React, { useEffect } from 'react';
import { useBrowserStore } from '../store/browserStore';
import { useSettingsStore } from '../store/settingsStore';

export default function BookmarksBar() {
  const { bookmarks, loadBookmarks, navigateTab, activeTabId } = useBrowserStore();
  const { settings } = useSettingsStore();

  useEffect(() => {
    loadBookmarks();
  }, [loadBookmarks]);

  const handleBookmarkClick = (url: string) => {
    if (activeTabId) {
      navigateTab(activeTabId, url);
    }
  };

  if (!settings.layout.widgets.bookmarks || bookmarks.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-grok-dark-800/50 border-b border-grok-accent-500/10 overflow-x-auto scrollbar-hide">
      {bookmarks.slice(0, settings.widgets.bookmarks.maxItems).map((bookmark) => (
        <button
          key={bookmark.id}
          onClick={() => handleBookmarkClick(bookmark.url)}
          className="flex items-center gap-2 px-3 py-1 rounded hover:bg-grok-accent-500/20 transition-colors text-sm text-gray-300 hover:text-grok-accent-500 whitespace-nowrap"
          style={{
            '--tw-text-opacity': '1',
          } as React.CSSProperties}
        >
          {bookmark.favicon && (
            <img src={bookmark.favicon} alt="" className="w-4 h-4" />
          )}
          <span>{bookmark.title}</span>
        </button>
      ))}
    </div>
  );
}

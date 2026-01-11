import React from 'react';
import { useBrowserStore } from '../../store/browserStore';
import { useSettingsStore } from '../../store/settingsStore';

export default function BookmarksWidget() {
  const { bookmarks, loadBookmarks } = useBrowserStore();
  const { settings } = useSettingsStore();

  React.useEffect(() => {
    loadBookmarks();
  }, [loadBookmarks]);

  if (!settings.widgets.bookmarks.enabled) {
    return null;
  }

  return (
    <div className="p-4 bg-grok-dark-800/50 rounded-lg border border-grok-accent-500/20">
      <h4 className="text-sm font-semibold text-grok-accent-500 mb-2">Bookmarks</h4>
      <div className="space-y-1">
        {bookmarks.slice(0, settings.widgets.bookmarks.maxItems).map((bookmark) => (
          <div key={bookmark.id} className="text-sm text-gray-300 hover:text-grok-accent-500 cursor-pointer">
            {bookmark.title}
          </div>
        ))}
      </div>
    </div>
  );
}

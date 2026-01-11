import React, { useState, useEffect } from 'react';
import { useBrowserStore } from '../store/browserStore';
import { useSettingsStore } from '../store/settingsStore';
import { SEARCH_ENGINES } from '../../shared/constants';

export default function AddressBar() {
  const { activeTabId, tabs, navigateTab } = useBrowserStore();
  const { settings } = useSettingsStore();
  const [url, setUrl] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const activeTab = tabs.find(t => t.id === activeTabId);

  useEffect(() => {
    if (activeTab) {
      setUrl(activeTab.url || '');
    }
  }, [activeTab]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTabId) return;

    let targetUrl = url.trim();
    
    // Check if it's a URL
    if (!targetUrl.includes('.') && !targetUrl.startsWith('http')) {
      // Treat as search query
      const searchEngine = SEARCH_ENGINES[settings.search.defaultEngine];
      targetUrl = searchEngine + encodeURIComponent(targetUrl);
    } else if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
      targetUrl = 'https://' + targetUrl;
    }

    navigateTab(activeTabId, targetUrl);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl">
      <div
        className={`
          flex items-center gap-2 px-4 py-3 rounded-lg
          bg-grok-dark-800 border-2 transition-all duration-200
          ${isFocused ? 'border-grok-accent-500 shadow-lg' : 'border-grok-accent-500/30'}
        `}
        style={{
          borderColor: isFocused ? settings.theme.accentColor : `${settings.theme.accentColor}4D`,
          boxShadow: isFocused ? `0 0 20px ${settings.theme.accentColor}40` : 'none',
        }}
      >
        <svg
          className="w-5 h-5 text-grok-accent-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          style={{ color: settings.theme.accentColor }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search or enter URL"
          className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none"
        />
        {activeTab?.isLoading && (
          <div className="w-4 h-4 border-2 border-grok-accent-500 border-t-transparent rounded-full animate-spin" />
        )}
      </div>
    </form>
  );
}

import React from 'react';
import { useBrowserStore } from '../store/browserStore';
import { useSettingsStore } from '../store/settingsStore';

export default function TabBar() {
  const { tabs, activeTabId, createTab, closeTab, switchTab } = useBrowserStore();
  const { settings } = useSettingsStore();

  const handleNewTab = () => {
    createTab('about:blank');
  };

  const handleCloseTab = (e: React.MouseEvent, tabId: string) => {
    e.stopPropagation();
    closeTab(tabId);
  };

  return (
    <div className="flex items-center bg-grok-dark-800 border-b border-grok-accent-500/20 px-2 h-10 z-10">
      <div className="flex-1 flex items-center overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            onClick={() => switchTab(tab.id)}
            className={`
              flex items-center gap-2 px-4 py-2 mx-1 rounded-t-lg cursor-pointer
              transition-all duration-200 min-w-[200px] max-w-[300px]
              ${tab.id === activeTabId
                ? 'bg-grok-dark-900 border-t border-x border-grok-accent-500/50'
                : 'bg-grok-dark-800 hover:bg-grok-dark-700'
              }
            `}
            style={{
              borderColor: tab.id === activeTabId ? settings.theme.accentColor : 'transparent',
            }}
          >
            {tab.favicon && (
              <img src={tab.favicon} alt="" className="w-4 h-4" />
            )}
            <span className="flex-1 truncate text-sm text-gray-300">
              {tab.title || 'New Tab'}
            </span>
            <button
              onClick={(e) => handleCloseTab(e, tab.id)}
              className="w-5 h-5 flex items-center justify-center rounded hover:bg-grok-accent-500/20 text-gray-400 hover:text-grok-accent-500"
            >
              ×
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={handleNewTab}
        className="w-8 h-8 flex items-center justify-center rounded hover:bg-grok-accent-500/20 text-grok-accent-500 ml-2"
        style={{ color: settings.theme.accentColor }}
      >
        +
      </button>
    </div>
  );
}

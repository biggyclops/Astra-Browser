import React, { useEffect } from 'react';
import { useSettingsStore } from './store/settingsStore';
import { useBrowserStore } from './store/browserStore';
import { useProfileStore } from './store/profileStore';
import TabBar from './components/TabBar';
import AddressBar from './components/AddressBar';
import BookmarksBar from './components/BookmarksBar';
import SettingsPanel from './components/Settings/SettingsPanel';
import BackgroundAnimation from './components/BackgroundAnimations/BackgroundAnimation';
import OllamaFloatingButton from './components/Ollama/OllamaFloatingButton';
import OllamaChatPanel from './components/Ollama/OllamaChatPanel';
import WebView from './components/WebView';
import IncognitoIndicator from './components/IncognitoIndicator';
import CommandPalette from './components/CommandPalette';
import { useOllamaStore } from './store/ollamaStore';

function App() {
  const { settings, loadSettings } = useSettingsStore();
  const { tabs, activeTabId, loadTabs, isDistractionFree, navigateTab, updateTab, addHistory } = useBrowserStore();
  const { loadProfiles } = useProfileStore();
  const { isOpen } = useOllamaStore();

  useEffect(() => {
    loadSettings();
    loadTabs();
    loadProfiles();
    
    // Create initial tab if none exist
    if (tabs.length === 0) {
      const { createTab } = useBrowserStore.getState();
      createTab('about:blank');
    }
  }, [loadSettings, loadTabs, loadProfiles]);

  const activeTab = tabs.find(t => t.id === activeTabId);

  const handleTabNavigate = (url: string) => {
    if (activeTabId) {
      navigateTab(activeTabId, url);
      // Track in history
      addHistory({
        url,
        title: activeTab?.title || '',
      });
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-grok-dark-900 text-white relative overflow-hidden">
      <BackgroundAnimation type={settings.theme.backgroundAnimation} />
      
      {!isDistractionFree && (
        <>
          <TabBar />
          {settings.layout.searchBarVisible && (
            <div className={`flex justify-center ${settings.layout.searchBarPosition === 'center' ? 'py-4' : 'py-2'}`}>
              <AddressBar />
            </div>
          )}
          {settings.layout.widgetsVisible && settings.layout.widgets.bookmarks && (
            <BookmarksBar />
          )}
        </>
      )}
      
      <div className="flex-1 relative z-10">
        {activeTab ? (
          <WebView
            tab={activeTab}
            onNavigate={handleTabNavigate}
            onUpdate={(updates) => updateTab(activeTab.id, updates)}
          />
        ) : (
          <div className="w-full h-full bg-grok-dark-900 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <p className="text-xl mb-2">No tabs open</p>
              <p className="text-sm">Press Ctrl+T to create a new tab</p>
            </div>
          </div>
        )}
      </div>

      <IncognitoIndicator />
      <CommandPalette />
      <SettingsPanel />
      <OllamaFloatingButton />
      {isOpen && <OllamaChatPanel />}
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { useSettingsStore } from '../../store/settingsStore';
import ThemeSettings from './ThemeSettings';
import LayoutSettings from './LayoutSettings';
import WidgetSettings from './WidgetSettings';
import ProfileSettings from './ProfileSettings';

export default function SettingsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'theme' | 'layout' | 'widgets' | 'profiles'>('theme');
  const { hasChanges, revertSettings } = useSettingsStore();
  const [showRevertPrompt, setShowRevertPrompt] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === ',') {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen]);

  useEffect(() => {
    if (hasChanges() && !showRevertPrompt) {
      const timer = setTimeout(() => {
        setShowRevertPrompt(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [hasChanges, showRevertPrompt]);

  const handleRevert = async () => {
    await revertSettings();
    setShowRevertPrompt(false);
  };

  return (
    <>
      {/* Settings Gear Icon */}
      <button
        data-settings-button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 w-12 h-12 rounded-full bg-grok-dark-800 border border-grok-accent-500/50 hover:border-grok-accent-500 flex items-center justify-center text-grok-accent-500 hover:bg-grok-accent-500/20 transition-all z-50"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      {/* Settings Panel */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="w-full max-w-4xl h-[80vh] bg-grok-dark-800 border border-grok-accent-500/50 rounded-lg flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-grok-accent-500/20">
              <h2 className="text-2xl font-bold text-grok-accent-500">Settings</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded hover:bg-grok-accent-500/20 text-gray-400 hover:text-grok-accent-500"
              >
                ×
              </button>
            </div>

            <div className="flex flex-1 overflow-hidden">
              <div className="w-48 border-r border-grok-accent-500/20 p-4 space-y-2">
                {(['theme', 'layout', 'widgets', 'profiles'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`w-full text-left px-4 py-2 rounded transition-colors ${
                      activeTab === tab
                        ? 'bg-grok-accent-500/20 text-grok-accent-500'
                        : 'text-gray-400 hover:text-white hover:bg-grok-dark-700'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {activeTab === 'theme' && <ThemeSettings />}
                {activeTab === 'layout' && <LayoutSettings />}
                {activeTab === 'widgets' && <WidgetSettings />}
                {activeTab === 'profiles' && <ProfileSettings />}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Revert Confirmation Prompt */}
      {showRevertPrompt && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-grok-dark-800 border border-grok-accent-500/50 rounded-lg p-4 shadow-lg z-50">
          <p className="text-white mb-3">Settings have been changed. Do you want to revert?</p>
          <div className="flex gap-2">
            <button
              onClick={handleRevert}
              className="px-4 py-2 bg-grok-accent-500/20 text-grok-accent-500 rounded hover:bg-grok-accent-500/30"
            >
              Revert
            </button>
            <button
              onClick={() => setShowRevertPrompt(false)}
              className="px-4 py-2 bg-grok-dark-700 text-gray-300 rounded hover:bg-grok-dark-600"
            >
              Keep Changes
            </button>
          </div>
        </div>
      )}
    </>
  );
}

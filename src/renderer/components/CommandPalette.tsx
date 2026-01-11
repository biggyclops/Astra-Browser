import React, { useState, useEffect, useRef } from 'react';
import { useBrowserStore } from '../store/browserStore';
import { useSettingsStore } from '../store/settingsStore';
import { useOllamaStore } from '../store/ollamaStore';

interface Command {
  id: string;
  label: string;
  action: () => void;
  shortcut?: string;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { createTab, setDistractionFree, isDistractionFree } = useBrowserStore();
  const { settings } = useSettingsStore();
  const { openChat } = useOllamaStore();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        setSearch('');
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const commands: Command[] = [
    {
      id: 'new-tab',
      label: 'New Tab',
      action: () => {
        createTab('about:blank');
        setIsOpen(false);
      },
      shortcut: 'Ctrl+T',
    },
    {
      id: 'toggle-distraction-free',
      label: isDistractionFree ? 'Exit Distraction-Free Mode' : 'Enter Distraction-Free Mode',
      action: () => {
        setDistractionFree(!isDistractionFree);
        setIsOpen(false);
      },
    },
    {
      id: 'open-ollama',
      label: 'Open Ollama Assistant',
      action: () => {
        openChat();
        setIsOpen(false);
      },
      shortcut: 'Ctrl+Shift+O',
    },
    {
      id: 'open-settings',
      label: 'Open Settings',
      action: () => {
        // Trigger settings panel
        const gearButton = document.querySelector('[data-settings-button]') as HTMLElement;
        if (gearButton) {
          gearButton.click();
        }
        setIsOpen(false);
      },
      shortcut: 'Ctrl+,',
    },
  ];

  const filteredCommands = commands.filter(cmd =>
    cmd.label.toLowerCase().includes(search.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-32" onClick={() => setIsOpen(false)}>
      <div
        className="w-full max-w-2xl bg-grok-dark-800 border border-grok-accent-500/50 rounded-lg shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-grok-accent-500/20">
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Type a command or search..."
            className="w-full bg-transparent text-white placeholder-gray-500 outline-none text-lg"
            style={{ color: settings.theme.accentColor }}
          />
        </div>
        <div className="max-h-96 overflow-y-auto">
          {filteredCommands.length === 0 ? (
            <div className="p-4 text-center text-gray-500">No commands found</div>
          ) : (
            filteredCommands.map((cmd, index) => (
              <button
                key={cmd.id}
                onClick={() => {
                  cmd.action();
                  setSearch('');
                }}
                className={`w-full text-left px-4 py-3 hover:bg-grok-accent-500/20 transition-colors ${
                  index === 0 ? 'bg-grok-accent-500/10' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-white">{cmd.label}</span>
                  {cmd.shortcut && (
                    <span className="text-xs text-gray-500 bg-grok-dark-700 px-2 py-1 rounded">
                      {cmd.shortcut}
                    </span>
                  )}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

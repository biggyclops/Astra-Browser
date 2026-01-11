import React from 'react';
import { useOllamaStore } from '../../store/ollamaStore';
import { useSettingsStore } from '../../store/settingsStore';

export default function OllamaFloatingButton() {
  const { openChat, isOpen } = useOllamaStore();
  const { settings } = useSettingsStore();

  if (!settings.ollama.enabled) {
    return null;
  }

  return (
    <button
      onClick={openChat}
      className={`fixed bottom-20 right-4 w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all z-40 ${
        isOpen
          ? 'bg-grok-accent-500/20 border-grok-accent-500'
          : 'bg-grok-dark-800 border-grok-accent-500/50 hover:border-grok-accent-500 hover:bg-grok-accent-500/20'
      }`}
      style={{
        borderColor: settings.theme.accentColor,
        color: settings.theme.accentColor,
      }}
      title="Open Ollama Assistant (Ctrl+Shift+O)"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
        />
      </svg>
    </button>
  );
}

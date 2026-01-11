import React, { useState, useEffect, useRef } from 'react';
import { useOllamaStore } from '../../store/ollamaStore';
import { useSettingsStore } from '../../store/settingsStore';
import { useBrowserStore } from '../../store/browserStore';
import OllamaMessage from './OllamaMessage';

export default function OllamaChatPanel() {
  const { chat, isOpen, closeChat, sendMessage, isLoading, clearChat } = useOllamaStore();
  const { settings } = useSettingsStore();
  const { tabs, activeTabId } = useBrowserStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeTab = tabs.find(t => t.id === activeTabId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'O') {
        e.preventDefault();
        closeChat();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyPress);
      return () => window.removeEventListener('keydown', handleKeyPress);
    }
  }, [isOpen, closeChat]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const context = activeTab ? {
      url: activeTab.url,
      title: activeTab.title,
      pageType: 'webpage',
    } : undefined;

    await sendMessage(input, context);
    setInput('');
  };

  const handleQuickAction = async (action: string) => {
    if (!activeTab) return;

    const context = {
      url: activeTab.url,
      title: activeTab.title,
      pageType: 'webpage',
    };

    let query = '';
    switch (action) {
      case 'explain':
        query = `Explain this page: ${activeTab.title}`;
        break;
      case 'summarize':
        query = `Summarize this page: ${activeTab.title}`;
        break;
      case 'code':
        query = `Help me understand the code or technical content on this page: ${activeTab.title}`;
        break;
      default:
        return;
    }

    await sendMessage(query, context);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-24 right-4 w-96 h-[600px] bg-grok-dark-800 border border-grok-accent-500/50 rounded-lg flex flex-col shadow-2xl z-50">
      <div className="flex items-center justify-between p-4 border-b border-grok-accent-500/20">
        <h3 className="text-lg font-semibold text-grok-accent-500">Ollama Assistant</h3>
        <div className="flex gap-2">
          <button
            onClick={clearChat}
            className="w-8 h-8 flex items-center justify-center rounded hover:bg-grok-accent-500/20 text-gray-400 hover:text-grok-accent-500"
            title="Clear chat"
          >
            🗑️
          </button>
          <button
            onClick={closeChat}
            className="w-8 h-8 flex items-center justify-center rounded hover:bg-grok-accent-500/20 text-gray-400 hover:text-grok-accent-500"
          >
            ×
          </button>
        </div>
      </div>

      {activeTab && (
        <div className="px-4 py-2 bg-grok-dark-700/50 border-b border-grok-accent-500/10">
          <div className="text-xs text-gray-400">Current page: {activeTab.title}</div>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => handleQuickAction('explain')}
              className="px-2 py-1 text-xs bg-grok-accent-500/20 text-grok-accent-500 rounded hover:bg-grok-accent-500/30"
            >
              Explain
            </button>
            <button
              onClick={() => handleQuickAction('summarize')}
              className="px-2 py-1 text-xs bg-grok-accent-500/20 text-grok-accent-500 rounded hover:bg-grok-accent-500/30"
            >
              Summarize
            </button>
            <button
              onClick={() => handleQuickAction('code')}
              className="px-2 py-1 text-xs bg-grok-accent-500/20 text-grok-accent-500 rounded hover:bg-grok-accent-500/30"
            >
              Code Help
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4">
        {chat?.messages.length === 0 && (
          <div className="text-center text-gray-400 mt-8">
            <p>Ask me anything!</p>
            <p className="text-sm mt-2">I can help explain pages, summarize content, or assist with coding.</p>
          </div>
        )}
        {chat?.messages.map((message) => (
          <OllamaMessage key={message.id} message={message} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-grok-dark-700 rounded-lg p-4">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-grok-accent-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-grok-accent-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-grok-accent-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-grok-accent-500/20">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Ollama..."
            className="flex-1 px-4 py-2 bg-grok-dark-700 border border-grok-accent-500/30 rounded text-white placeholder-gray-500 focus:outline-none focus:border-grok-accent-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-4 py-2 bg-grok-accent-500/20 text-grok-accent-500 rounded hover:bg-grok-accent-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ color: settings.theme.accentColor }}
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
}

import { create } from 'zustand';
import { OllamaMessage, OllamaChat } from '../../shared/types';

interface OllamaStore {
  chat: OllamaChat | null;
  isOpen: boolean;
  isLoading: boolean;
  models: Array<{ name: string; size: number }>;
  currentModel: string;
  
  openChat: () => void;
  closeChat: () => void;
  sendMessage: (content: string, context?: any) => Promise<void>;
  clearChat: () => void;
  loadModels: () => Promise<void>;
  setModel: (model: string) => void;
}

export const useOllamaStore = create<OllamaStore>((set, get) => ({
  chat: null,
  isOpen: false,
  isLoading: false,
  models: [],
  currentModel: 'llama3.2',

  openChat: () => {
    set({ isOpen: true });
    if (!get().chat) {
      set({
        chat: {
          id: `chat-${Date.now()}`,
          messages: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      });
    }
  },

  closeChat: () => {
    set({ isOpen: false });
  },

  sendMessage: async (content, context) => {
    const { chat, currentModel } = get();
    if (!chat) return;

    const userMessage: OllamaMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      timestamp: Date.now(),
      context,
    };

    const updatedChat: OllamaChat = {
      ...chat,
      messages: [...chat.messages, userMessage],
      updatedAt: Date.now(),
    };

    set({ chat: updatedChat, isLoading: true });

    try {
      const response = await window.electronAPI.askOllama(content, context);
      
      const assistantMessage: OllamaMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: response,
        timestamp: Date.now(),
        context,
      };

      const finalChat: OllamaChat = {
        ...updatedChat,
        messages: [...updatedChat.messages, assistantMessage],
        updatedAt: Date.now(),
      };

      set({ chat: finalChat, isLoading: false });
    } catch (error) {
      console.error('Failed to send message to Ollama:', error);
      const errorMessage: OllamaMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please make sure Ollama is running and try again.',
        timestamp: Date.now(),
      };
      set({
        chat: {
          ...updatedChat,
          messages: [...updatedChat.messages, errorMessage],
          updatedAt: Date.now(),
        },
        isLoading: false,
      });
    }
  },

  clearChat: () => {
    set({
      chat: {
        id: `chat-${Date.now()}`,
        messages: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    });
  },

  loadModels: async () => {
    try {
      const models = await window.electronAPI.getOllamaModels();
      set({ models });
    } catch (error) {
      console.error('Failed to load Ollama models:', error);
    }
  },

  setModel: (model) => {
    set({ currentModel: model });
  },
}));

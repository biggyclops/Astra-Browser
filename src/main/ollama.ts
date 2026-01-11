import { ipcMain } from 'electron';
import { IPC_CHANNELS } from '../shared/constants';
import { OllamaMessage } from '../shared/types';

const OLLAMA_ENDPOINT = 'http://localhost:11434';

async function fetchOllama(endpoint: string, options: RequestInit = {}) {
  try {
    const response = await fetch(`${OLLAMA_ENDPOINT}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    return response;
  } catch (error) {
    console.error('Ollama API error:', error);
    throw error;
  }
}

export function setupOllama(): void {
  // Ask Ollama with context
  ipcMain.handle(IPC_CHANNELS.OLLAMA_ASK, async (event, query: string, context?: any) => {
    try {
      const messages: Array<{ role: string; content: string }> = [];
      
      if (context) {
        if (context.pageTitle) {
          messages.push({
            role: 'system',
            content: `User is currently viewing: ${context.pageTitle} (${context.url || ''})`,
          });
        }
        if (context.pageType) {
          messages.push({
            role: 'system',
            content: `Page type: ${context.pageType}`,
          });
        }
      }
      
      messages.push({
        role: 'user',
        content: query,
      });

      const response = await fetchOllama('/api/chat', {
        method: 'POST',
        body: JSON.stringify({
          model: 'llama3.2',
          messages,
          stream: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.message?.content || '';
    } catch (error) {
      console.error('Error asking Ollama:', error);
      throw error;
    }
  });

  // Get available models
  ipcMain.handle(IPC_CHANNELS.OLLAMA_GET_MODELS, async () => {
    try {
      const response = await fetchOllama('/api/tags');
      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.statusText}`);
      }
      const data = await response.json();
      return data.models || [];
    } catch (error) {
      console.error('Error fetching Ollama models:', error);
      return [];
    }
  });

  // Get context for current session
  ipcMain.handle(IPC_CHANNELS.OLLAMA_GET_CONTEXT, async (event, url?: string) => {
    // This will be enhanced with activity tracking
    return {
      url,
      timestamp: Date.now(),
    };
  });
}

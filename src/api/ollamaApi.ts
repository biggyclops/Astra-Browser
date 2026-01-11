// Ollama API client for renderer process
// This is a wrapper around the IPC calls to the main process

export interface OllamaModel {
  name: string;
  size: number;
  digest: string;
}

export interface OllamaChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface OllamaChatRequest {
  model: string;
  messages: OllamaChatMessage[];
  stream?: boolean;
}

export class OllamaAPI {
  private endpoint: string;

  constructor(endpoint: string = 'http://localhost:11434') {
    this.endpoint = endpoint;
  }

  async ask(query: string, context?: any): Promise<string> {
    return window.electronAPI.askOllama(query, context);
  }

  async getModels(): Promise<OllamaModel[]> {
    return window.electronAPI.getOllamaModels();
  }

  async trackActivity(activity: any): Promise<void> {
    return window.electronAPI.trackActivity(activity);
  }

  async getContext(url?: string): Promise<any> {
    return window.electronAPI.getContext(url);
  }
}

export const ollamaAPI = new OllamaAPI();

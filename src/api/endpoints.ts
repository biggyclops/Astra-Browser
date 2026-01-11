// API endpoint definitions
export const OLLAMA_ENDPOINTS = {
  CHAT: '/api/chat',
  GENERATE: '/api/generate',
  MODELS: '/api/tags',
  PULL: '/api/pull',
} as const;

export const DEFAULT_OLLAMA_URL = 'http://localhost:11434';

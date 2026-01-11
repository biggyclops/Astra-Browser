import React from 'react';
import { OllamaMessage as OllamaMessageType } from '../../../shared/types';

interface OllamaMessageProps {
  message: OllamaMessageType;
}

export default function OllamaMessage({ message }: OllamaMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-[80%] rounded-lg p-4 ${
          isUser
            ? 'bg-grok-accent-500/20 text-grok-accent-500'
            : 'bg-grok-dark-700 text-gray-300'
        }`}
      >
        <div className="whitespace-pre-wrap">{message.content}</div>
        {message.context && (
          <div className="mt-2 text-xs opacity-60">
            {message.context.title && <div>Page: {message.context.title}</div>}
            {message.context.pageType && <div>Type: {message.context.pageType}</div>}
          </div>
        )}
        <div className="mt-2 text-xs opacity-50">
          {new Date(message.timestamp).toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
}

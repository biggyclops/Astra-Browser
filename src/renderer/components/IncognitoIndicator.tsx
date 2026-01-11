import React from 'react';
import { useBrowserStore } from '../store/browserStore';

export default function IncognitoIndicator() {
  const { isIncognito } = useBrowserStore();

  if (!isIncognito) {
    return null;
  }

  return (
    <div className="fixed top-2 right-2 px-3 py-1 bg-purple-500/20 border border-purple-500/50 rounded-full text-purple-400 text-xs z-50">
      🔒 Incognito
    </div>
  );
}

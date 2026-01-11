import React from 'react';
import { useSettingsStore } from '../../store/settingsStore';

export default function NewsWidget() {
  const { settings } = useSettingsStore();

  if (!settings.widgets.news.enabled) {
    return null;
  }

  // Placeholder - would integrate with news API
  return (
    <div className="p-4 bg-grok-dark-800/50 rounded-lg border border-grok-accent-500/20">
      <h4 className="text-sm font-semibold text-grok-accent-500 mb-2">News</h4>
      <div className="text-xs text-gray-500">
        News widget - configure sources in settings
      </div>
    </div>
  );
}

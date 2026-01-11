import React from 'react';
import { useSettingsStore } from '../../store/settingsStore';

export default function WidgetSettings() {
  const { settings, updateSettings } = useSettingsStore();

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-grok-accent-500">Widgets</h3>

      <div className="space-y-4">
        <div>
          <label className="flex items-center gap-3 cursor-pointer mb-2">
            <input
              type="checkbox"
              checked={settings.widgets.weather.enabled}
              onChange={(e) => updateSettings({ widgets: { ...settings.widgets, weather: { ...settings.widgets.weather, enabled: e.target.checked } } })}
              className="w-5 h-5 rounded bg-grok-dark-700 border-grok-accent-500/30 text-grok-accent-500"
            />
            <span className="text-gray-300">Weather Widget</span>
          </label>
          {settings.widgets.weather.enabled && (
            <div className="pl-8 space-y-2">
              <input
                type="text"
                placeholder="Location"
                value={settings.widgets.weather.location || ''}
                onChange={(e) => updateSettings({ widgets: { ...settings.widgets, weather: { ...settings.widgets.weather, location: e.target.value } } })}
                className="w-full px-4 py-2 bg-grok-dark-700 border border-grok-accent-500/30 rounded text-white"
              />
              <input
                type="text"
                placeholder="API Key (optional)"
                value={settings.widgets.weather.apiKey || ''}
                onChange={(e) => updateSettings({ widgets: { ...settings.widgets, weather: { ...settings.widgets.weather, apiKey: e.target.value } } })}
                className="w-full px-4 py-2 bg-grok-dark-700 border border-grok-accent-500/30 rounded text-white"
              />
            </div>
          )}
        </div>

        <div>
          <label className="flex items-center gap-3 cursor-pointer mb-2">
            <input
              type="checkbox"
              checked={settings.widgets.news.enabled}
              onChange={(e) => updateSettings({ widgets: { ...settings.widgets, news: { ...settings.widgets.news, enabled: e.target.checked } } })}
              className="w-5 h-5 rounded bg-grok-dark-700 border-grok-accent-500/30 text-grok-accent-500"
            />
            <span className="text-gray-300">News Widget</span>
          </label>
        </div>

        <div>
          <label className="flex items-center gap-3 cursor-pointer mb-2">
            <input
              type="checkbox"
              checked={settings.widgets.bookmarks.enabled}
              onChange={(e) => updateSettings({ widgets: { ...settings.widgets, bookmarks: { ...settings.widgets.bookmarks, enabled: e.target.checked } } })}
              className="w-5 h-5 rounded bg-grok-dark-700 border-grok-accent-500/30 text-grok-accent-500"
            />
            <span className="text-gray-300">Bookmarks Widget</span>
          </label>
          {settings.widgets.bookmarks.enabled && (
            <div className="pl-8">
              <label className="block text-sm text-gray-400 mb-1">Max Items</label>
              <input
                type="number"
                value={settings.widgets.bookmarks.maxItems}
                onChange={(e) => updateSettings({ widgets: { ...settings.widgets, bookmarks: { ...settings.widgets.bookmarks, maxItems: parseInt(e.target.value) || 10 } } })}
                className="w-full px-4 py-2 bg-grok-dark-700 border border-grok-accent-500/30 rounded text-white"
                min="1"
                max="50"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { useSettingsStore } from '../../store/settingsStore';

export default function LayoutSettings() {
  const { settings, updateSettings } = useSettingsStore();

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-grok-accent-500">Layout</h3>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Search Bar Position
        </label>
        <select
          value={settings.layout.searchBarPosition}
          onChange={(e) => updateSettings({ layout: { ...settings.layout, searchBarPosition: e.target.value as any } })}
          className="w-full px-4 py-2 bg-grok-dark-700 border border-grok-accent-500/30 rounded text-white"
        >
          <option value="top">Top</option>
          <option value="center">Center</option>
        </select>
      </div>

      <div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.layout.searchBarVisible}
            onChange={(e) => updateSettings({ layout: { ...settings.layout, searchBarVisible: e.target.checked } })}
            className="w-5 h-5 rounded bg-grok-dark-700 border-grok-accent-500/30 text-grok-accent-500"
          />
          <span className="text-gray-300">Show Search Bar</span>
        </label>
      </div>

      <div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.layout.widgetsVisible}
            onChange={(e) => updateSettings({ layout: { ...settings.layout, widgetsVisible: e.target.checked } })}
            className="w-5 h-5 rounded bg-grok-dark-700 border-grok-accent-500/30 text-grok-accent-500"
          />
          <span className="text-gray-300">Show Widgets</span>
        </label>
      </div>

      <div className="pl-6 space-y-2">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.layout.widgets.weather}
            onChange={(e) => updateSettings({ layout: { ...settings.layout, widgets: { ...settings.layout.widgets, weather: e.target.checked } } })}
            className="w-5 h-5 rounded bg-grok-dark-700 border-grok-accent-500/30 text-grok-accent-500"
          />
          <span className="text-gray-300">Weather Widget</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.layout.widgets.news}
            onChange={(e) => updateSettings({ layout: { ...settings.layout, widgets: { ...settings.layout.widgets, news: e.target.checked } } })}
            className="w-5 h-5 rounded bg-grok-dark-700 border-grok-accent-500/30 text-grok-accent-500"
          />
          <span className="text-gray-300">News Widget</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.layout.widgets.bookmarks}
            onChange={(e) => updateSettings({ layout: { ...settings.layout, widgets: { ...settings.layout.widgets, bookmarks: e.target.checked } } })}
            className="w-5 h-5 rounded bg-grok-dark-700 border-grok-accent-500/30 text-grok-accent-500"
          />
          <span className="text-gray-300">Bookmarks Widget</span>
        </label>
      </div>
    </div>
  );
}

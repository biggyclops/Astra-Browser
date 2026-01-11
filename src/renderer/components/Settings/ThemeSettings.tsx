import React from 'react';
import { useSettingsStore } from '../../store/settingsStore';

export default function ThemeSettings() {
  const { settings, updateSettings } = useSettingsStore();

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-grok-accent-500">Theme</h3>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Accent Color
        </label>
        <div className="flex items-center gap-4">
          <input
            type="color"
            value={settings.theme.accentColor}
            onChange={(e) => updateSettings({ theme: { ...settings.theme, accentColor: e.target.value } })}
            className="w-16 h-16 rounded cursor-pointer"
          />
          <input
            type="text"
            value={settings.theme.accentColor}
            onChange={(e) => updateSettings({ theme: { ...settings.theme, accentColor: e.target.value } })}
            className="flex-1 px-4 py-2 bg-grok-dark-700 border border-grok-accent-500/30 rounded text-white"
          />
        </div>
      </div>

      <div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.theme.darkMode}
            onChange={(e) => updateSettings({ theme: { ...settings.theme, darkMode: e.target.checked } })}
            className="w-5 h-5 rounded bg-grok-dark-700 border-grok-accent-500/30 text-grok-accent-500 focus:ring-grok-accent-500"
          />
          <span className="text-gray-300">Dark Mode</span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Background Animation
        </label>
        <select
          value={settings.theme.backgroundAnimation}
          onChange={(e) => updateSettings({ theme: { ...settings.theme, backgroundAnimation: e.target.value as any } })}
          className="w-full px-4 py-2 bg-grok-dark-700 border border-grok-accent-500/30 rounded text-white"
        >
          <option value="starfield">Starfield</option>
          <option value="grid">Grid</option>
          <option value="none">None</option>
        </select>
      </div>
    </div>
  );
}

import React from 'react';
import { useSettingsStore } from '../../store/settingsStore';

export default function WeatherWidget() {
  const { settings } = useSettingsStore();

  if (!settings.widgets.weather.enabled) {
    return null;
  }

  // Placeholder - would integrate with weather API
  return (
    <div className="p-4 bg-grok-dark-800/50 rounded-lg border border-grok-accent-500/20">
      <h4 className="text-sm font-semibold text-grok-accent-500 mb-2">Weather</h4>
      <div className="text-gray-300">
        {settings.widgets.weather.location || 'No location set'}
      </div>
      <div className="text-xs text-gray-500 mt-1">
        Configure in settings to enable weather data
      </div>
    </div>
  );
}

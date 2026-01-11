import { ipcMain } from 'electron';
import Store from 'electron-store';
import { IPC_CHANNELS } from '../shared/constants';
import { Settings, DEFAULT_SETTINGS } from '../shared/constants';

const settingsStore = new Store<{ settings: Settings }>({
  name: 'settings',
  defaults: {
    settings: DEFAULT_SETTINGS as Settings,
  },
});

export function setupSettings(): void {
  // Get settings
  ipcMain.handle(IPC_CHANNELS.GET_SETTINGS, () => {
    return settingsStore.get('settings', DEFAULT_SETTINGS as Settings);
  });

  // Update settings
  ipcMain.handle(IPC_CHANNELS.UPDATE_SETTINGS, (event, updates: Partial<Settings>) => {
    const currentSettings = settingsStore.get('settings', DEFAULT_SETTINGS as Settings);
    const newSettings = { ...currentSettings, ...updates };
    settingsStore.set('settings', newSettings);
    return newSettings;
  });
}

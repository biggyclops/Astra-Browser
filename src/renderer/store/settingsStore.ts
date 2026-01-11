import { create } from 'zustand';
import { Settings } from '../../shared/types';
import { DEFAULT_SETTINGS } from '../../shared/constants';

interface SettingsStore {
  settings: Settings;
  previousSettings: Settings | null;
  isLoading: boolean;
  loadSettings: () => Promise<void>;
  updateSettings: (updates: Partial<Settings>) => Promise<void>;
  revertSettings: () => Promise<void>;
  hasChanges: () => boolean;
}

export const useSettingsStore = create<SettingsStore>((set, get) => ({
  settings: DEFAULT_SETTINGS as Settings,
  previousSettings: null,
  isLoading: false,

  loadSettings: async () => {
    set({ isLoading: true });
    try {
      const settings = await window.electronAPI.getSettings();
      set({ settings, isLoading: false });
    } catch (error) {
      console.error('Failed to load settings:', error);
      set({ isLoading: false });
    }
  },

  updateSettings: async (updates) => {
    const { settings } = get();
    const newSettings = { ...settings, ...updates };
    
    // Store previous settings for revert
    set({ previousSettings: settings });
    
    // Apply instantly
    set({ settings: newSettings });
    
    // Save to backend
    try {
      await window.electronAPI.updateSettings(updates);
    } catch (error) {
      console.error('Failed to update settings:', error);
      // Revert on error
      set({ settings, previousSettings: null });
    }
  },

  revertSettings: async () => {
    const { previousSettings } = get();
    if (previousSettings) {
      set({ settings: previousSettings, previousSettings: null });
      try {
        await window.electronAPI.updateSettings(previousSettings);
      } catch (error) {
        console.error('Failed to revert settings:', error);
      }
    }
  },

  hasChanges: () => {
    const { previousSettings } = get();
    return previousSettings !== null;
  },
}));

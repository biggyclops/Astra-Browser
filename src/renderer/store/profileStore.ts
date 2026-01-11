import { create } from 'zustand';
import { Profile, Settings } from '../../shared/types';

interface ProfileStore {
  profiles: Profile[];
  currentProfile: Profile | null;
  isLoading: boolean;
  loadProfiles: () => Promise<void>;
  createProfile: (name: string, settings?: Settings) => Promise<Profile>;
  deleteProfile: (profileId: string) => Promise<void>;
  switchProfile: (profileId: string) => Promise<void>;
}

export const useProfileStore = create<ProfileStore>((set, get) => ({
  profiles: [],
  currentProfile: null,
  isLoading: false,

  loadProfiles: async () => {
    set({ isLoading: true });
    try {
      const profiles = await window.electronAPI.getProfiles();
      const currentProfile = await window.electronAPI.getCurrentProfile();
      set({ profiles, currentProfile, isLoading: false });
    } catch (error) {
      console.error('Failed to load profiles:', error);
      set({ isLoading: false });
    }
  },

  createProfile: async (name, settings) => {
    try {
      const profile = await window.electronAPI.createProfile(name, settings);
      const { profiles } = get();
      set({ profiles: [...profiles, profile] });
      return profile;
    } catch (error) {
      console.error('Failed to create profile:', error);
      throw error;
    }
  },

  deleteProfile: async (profileId) => {
    try {
      await window.electronAPI.deleteProfile(profileId);
      const { profiles, currentProfile } = get();
      const filtered = profiles.filter(p => p.id !== profileId);
      const newCurrent = currentProfile?.id === profileId ? filtered[0] : currentProfile;
      set({ profiles: filtered, currentProfile: newCurrent || null });
    } catch (error) {
      console.error('Failed to delete profile:', error);
      throw error;
    }
  },

  switchProfile: async (profileId) => {
    try {
      const profile = await window.electronAPI.switchProfile(profileId);
      set({ currentProfile: profile });
      // Reload settings after switching profile
      const { loadSettings } = await import('./settingsStore');
      const settingsStore = useSettingsStore.getState();
      await settingsStore.loadSettings();
    } catch (error) {
      console.error('Failed to switch profile:', error);
      throw error;
    }
  },
}));

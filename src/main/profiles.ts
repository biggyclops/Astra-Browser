import { ipcMain } from 'electron';
import Store from 'electron-store';
import { IPC_CHANNELS } from '../shared/constants';
import { Profile, Settings, DEFAULT_SETTINGS } from '../shared/constants';

const profilesStore = new Store<{ profiles: Profile[]; currentProfileId: string }>({
  name: 'profiles',
  defaults: {
    profiles: [
      {
        id: 'default',
        name: 'Default',
        settings: DEFAULT_SETTINGS as Settings,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ],
    currentProfileId: 'default',
  },
});

export function setupProfiles(): void {
  // Get all profiles
  ipcMain.handle(IPC_CHANNELS.GET_PROFILES, () => {
    return profilesStore.get('profiles', []);
  });

  // Get current profile
  ipcMain.handle(IPC_CHANNELS.GET_CURRENT_PROFILE, () => {
    const profiles = profilesStore.get('profiles', []);
    const currentProfileId = profilesStore.get('currentProfileId', 'default');
    return profiles.find(p => p.id === currentProfileId) || profiles[0];
  });

  // Create profile
  ipcMain.handle(IPC_CHANNELS.CREATE_PROFILE, (event, name: string, settings?: Settings) => {
    const profiles = profilesStore.get('profiles', []);
    const newProfile: Profile = {
      id: `profile-${Date.now()}`,
      name,
      settings: settings || (DEFAULT_SETTINGS as Settings),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    profiles.push(newProfile);
    profilesStore.set('profiles', profiles);
    return newProfile;
  });

  // Delete profile
  ipcMain.handle(IPC_CHANNELS.DELETE_PROFILE, (event, profileId: string) => {
    if (profileId === 'default') {
      throw new Error('Cannot delete default profile');
    }
    const profiles = profilesStore.get('profiles', []);
    const filtered = profiles.filter(p => p.id !== profileId);
    profilesStore.set('profiles', filtered);
    
    // If deleted profile was current, switch to default
    const currentProfileId = profilesStore.get('currentProfileId', 'default');
    if (currentProfileId === profileId) {
      profilesStore.set('currentProfileId', 'default');
    }
  });

  // Switch profile
  ipcMain.handle(IPC_CHANNELS.SWITCH_PROFILE, (event, profileId: string) => {
    const profiles = profilesStore.get('profiles', []);
    const profile = profiles.find(p => p.id === profileId);
    if (!profile) {
      throw new Error('Profile not found');
    }
    profilesStore.set('currentProfileId', profileId);
    return profile;
  });
}

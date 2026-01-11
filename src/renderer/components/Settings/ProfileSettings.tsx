import React, { useState } from 'react';
import { useProfileStore } from '../../store/profileStore';
import { useSettingsStore } from '../../store/settingsStore';

export default function ProfileSettings() {
  const { profiles, currentProfile, createProfile, deleteProfile, switchProfile, loadProfiles } = useProfileStore();
  const { settings } = useSettingsStore();
  const [newProfileName, setNewProfileName] = useState('');

  React.useEffect(() => {
    loadProfiles();
  }, [loadProfiles]);

  const handleCreateProfile = async () => {
    if (newProfileName.trim()) {
      await createProfile(newProfileName, settings);
      setNewProfileName('');
      loadProfiles();
    }
  };

  const handleDeleteProfile = async (profileId: string) => {
    if (window.confirm('Are you sure you want to delete this profile?')) {
      await deleteProfile(profileId);
      loadProfiles();
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-grok-accent-500">Profiles</h3>

      <div className="space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="New profile name"
            value={newProfileName}
            onChange={(e) => setNewProfileName(e.target.value)}
            className="flex-1 px-4 py-2 bg-grok-dark-700 border border-grok-accent-500/30 rounded text-white"
          />
          <button
            onClick={handleCreateProfile}
            className="px-4 py-2 bg-grok-accent-500/20 text-grok-accent-500 rounded hover:bg-grok-accent-500/30"
          >
            Create
          </button>
        </div>

        <div className="space-y-2">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className={`flex items-center justify-between p-4 rounded border ${
                currentProfile?.id === profile.id
                  ? 'border-grok-accent-500 bg-grok-accent-500/10'
                  : 'border-grok-accent-500/30 bg-grok-dark-700'
              }`}
            >
              <div>
                <div className="text-white font-medium">{profile.name}</div>
                <div className="text-sm text-gray-400">
                  Created: {new Date(profile.createdAt).toLocaleDateString()}
                </div>
              </div>
              <div className="flex gap-2">
                {currentProfile?.id !== profile.id && (
                  <button
                    onClick={() => switchProfile(profile.id)}
                    className="px-3 py-1 bg-grok-accent-500/20 text-grok-accent-500 rounded hover:bg-grok-accent-500/30 text-sm"
                  >
                    Switch
                  </button>
                )}
                {profile.id !== 'default' && (
                  <button
                    onClick={() => handleDeleteProfile(profile.id)}
                    className="px-3 py-1 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 text-sm"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

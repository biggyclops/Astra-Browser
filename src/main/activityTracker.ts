import { ipcMain } from 'electron';
import Store from 'electron-store';
import { IPC_CHANNELS } from '../shared/constants';
import { ActivityEvent } from '../shared/types';

const activityStore = new Store<{ activities: ActivityEvent[] }>({
  name: 'activity',
  defaults: {
    activities: [],
  },
});

let trackingEnabled = true;

function categorizeUrl(url: string): ActivityEvent['category'] {
  const urlLower = url.toLowerCase();
  
  if (urlLower.includes('github.com') || urlLower.includes('stackoverflow.com') || 
      urlLower.includes('developer.') || urlLower.includes('docs.') ||
      urlLower.includes('npmjs.com') || urlLower.includes('mdn')) {
    return 'coding';
  }
  
  if (urlLower.includes('docs.') || urlLower.includes('documentation') ||
      urlLower.includes('wiki') || urlLower.includes('readthedocs')) {
    return 'docs';
  }
  
  if (urlLower.includes('news') || urlLower.includes('article') ||
      urlLower.includes('blog') || urlLower.includes('medium.com')) {
    return 'news';
  }
  
  if (urlLower.includes('tech') || urlLower.includes('technology') ||
      urlLower.includes('wired.com') || urlLower.includes('techcrunch')) {
    return 'tech';
  }
  
  return 'other';
}

export function setupActivityTracker(): void {
  // Track activity
  ipcMain.handle(IPC_CHANNELS.TRACK_ACTIVITY, (event, activity: Omit<ActivityEvent, 'id' | 'timestamp'>) => {
    if (!trackingEnabled) {
      return;
    }

    const activities = activityStore.get('activities', []);
    const newActivity: ActivityEvent = {
      ...activity,
      id: `activity-${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
      category: activity.category || categorizeUrl(activity.url || ''),
    };

    activities.push(newActivity);
    
    // Keep only last 1000 activities
    if (activities.length > 1000) {
      activities.shift();
    }

    activityStore.set('activities', activities);
    return newActivity;
  });

  // Get activity history
  ipcMain.handle(IPC_CHANNELS.GET_ACTIVITY, (event, limit = 100) => {
    const activities = activityStore.get('activities', []);
    return activities.slice(-limit);
  });

  // Clear activity
  ipcMain.handle('activity:clear', () => {
    activityStore.set('activities', []);
  });

  // Toggle tracking
  ipcMain.handle('activity:toggle', (event, enabled: boolean) => {
    trackingEnabled = enabled;
    return trackingEnabled;
  });

  // Track activity for Ollama
  ipcMain.handle(IPC_CHANNELS.OLLAMA_TRACK_ACTIVITY, (event, activity: Omit<ActivityEvent, 'id' | 'timestamp'>) => {
    return ipcMain.emit(IPC_CHANNELS.TRACK_ACTIVITY, event, activity);
  });
}

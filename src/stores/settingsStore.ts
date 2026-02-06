import { create } from 'zustand';
import type { AppSettings } from '../types';
import { getSettings, saveSettings, initializeSettings } from '../db/database';

interface SettingsState {
  settings: AppSettings | null;
  isLoading: boolean;
  isPinVerified: boolean;
  sessionStartTime: Date | null;

  loadSettings: () => Promise<void>;
  verifyPin: (pin: string) => boolean;
  clearPinVerification: () => void;
  updatePin: (newPin: string) => Promise<void>;
  toggleSound: () => Promise<void>;
  toggleHaptic: () => Promise<void>;
  toggleStrokeGuides: () => Promise<void>;
  toggleAdaptive: () => Promise<void>;
  updateBreakReminder: (minutes: number) => Promise<void>;
  startSession: () => void;
  shouldShowBreakReminder: () => boolean;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: null,
  isLoading: false,
  isPinVerified: false,
  sessionStartTime: null,

  loadSettings: async () => {
    set({ isLoading: true });
    try {
      let settings = await getSettings();
      if (!settings) {
        settings = await initializeSettings();
      }
      set({ settings, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error('Error loading settings:', error);
    }
  },

  verifyPin: (pin: string) => {
    const { settings } = get();
    if (settings && settings.parentPin === pin) {
      set({ isPinVerified: true });
      return true;
    }
    return false;
  },

  clearPinVerification: () => {
    set({ isPinVerified: false });
  },

  updatePin: async (newPin: string) => {
    const { settings } = get();
    if (settings) {
      const updated = { ...settings, parentPin: newPin };
      await saveSettings(updated);
      set({ settings: updated });
    }
  },

  toggleSound: async () => {
    const { settings } = get();
    if (settings) {
      const updated = { ...settings, soundEnabled: !settings.soundEnabled };
      await saveSettings(updated);
      set({ settings: updated });
    }
  },

  toggleHaptic: async () => {
    const { settings } = get();
    if (settings) {
      const updated = { ...settings, hapticEnabled: !settings.hapticEnabled };
      await saveSettings(updated);
      set({ settings: updated });
    }
  },

  toggleStrokeGuides: async () => {
    const { settings } = get();
    if (settings) {
      const updated = { ...settings, showStrokeGuides: !settings.showStrokeGuides };
      await saveSettings(updated);
      set({ settings: updated });
    }
  },

  toggleAdaptive: async () => {
    const { settings } = get();
    if (settings) {
      const updated = { ...settings, adaptiveEnabled: !settings.adaptiveEnabled };
      await saveSettings(updated);
      set({ settings: updated });
    }
  },

  updateBreakReminder: async (minutes: number) => {
    const { settings } = get();
    if (settings) {
      const updated = { ...settings, breakReminderMinutes: minutes };
      await saveSettings(updated);
      set({ settings: updated });
    }
  },

  startSession: () => {
    set({ sessionStartTime: new Date() });
  },

  shouldShowBreakReminder: () => {
    const { settings, sessionStartTime } = get();
    if (!settings || !sessionStartTime) return false;

    const elapsed = Date.now() - sessionStartTime.getTime();
    const reminderMs = settings.breakReminderMinutes * 60 * 1000;
    return elapsed >= reminderMs;
  },
}));

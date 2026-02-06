import { create } from 'zustand';
import type { Profile, LetterCase } from '../types';
import {
  getAllProfiles,
  getProfile,
  createProfile,
  updateProfile,
  deleteProfile as dbDeleteProfile,
  initializeProfileProgress,
} from '../db/database';

interface ProfileState {
  profiles: Profile[];
  currentProfile: Profile | null;
  isLoading: boolean;
  error: string | null;

  loadProfiles: () => Promise<void>;
  setCurrentProfile: (profileId: string) => Promise<void>;
  clearCurrentProfile: () => void;
  addProfile: (name: string, avatarId: string) => Promise<Profile>;
  removeProfile: (profileId: string) => Promise<void>;
  updateProfileSettings: (profileId: string, updates: Partial<Profile>) => Promise<void>;
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profiles: [],
  currentProfile: null,
  isLoading: false,
  error: null,

  loadProfiles: async () => {
    set({ isLoading: true, error: null });
    try {
      const profiles = await getAllProfiles();
      set({ profiles, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to load profiles', isLoading: false });
      console.error('Error loading profiles:', error);
    }
  },

  setCurrentProfile: async (profileId: string) => {
    set({ isLoading: true, error: null });
    try {
      const profile = await getProfile(profileId);
      if (profile) {
        // Update last active time
        await updateProfile(profileId, { lastActiveAt: new Date() });
        set({ currentProfile: { ...profile, lastActiveAt: new Date() }, isLoading: false });
      } else {
        set({ error: 'Profile not found', isLoading: false });
      }
    } catch (error) {
      set({ error: 'Failed to set profile', isLoading: false });
      console.error('Error setting profile:', error);
    }
  },

  clearCurrentProfile: () => {
    set({ currentProfile: null });
  },

  addProfile: async (name: string, avatarId: string) => {
    set({ isLoading: true, error: null });
    try {
      const id = crypto.randomUUID();
      const profile: Profile = {
        id,
        name,
        avatarId,
        currentCase: 'lowercase' as LetterCase,
        adaptiveMode: true,
        baseTolerance: 0.4,
        createdAt: new Date(),
        lastActiveAt: new Date(),
      };

      await createProfile(profile);
      await initializeProfileProgress(id);

      await get().loadProfiles();
      set({ isLoading: false });
      return profile;
    } catch (error) {
      set({ error: 'Failed to create profile', isLoading: false });
      console.error('Error creating profile:', error);
      throw error;
    }
  },

  removeProfile: async (profileId: string) => {
    set({ isLoading: true, error: null });
    try {
      await dbDeleteProfile(profileId);

      const { currentProfile } = get();
      if (currentProfile?.id === profileId) {
        set({ currentProfile: null });
      }

      await get().loadProfiles();
      set({ isLoading: false });
    } catch (error) {
      set({ error: 'Failed to delete profile', isLoading: false });
      console.error('Error deleting profile:', error);
    }
  },

  updateProfileSettings: async (profileId: string, updates: Partial<Profile>) => {
    try {
      await updateProfile(profileId, updates);

      const { currentProfile } = get();
      if (currentProfile?.id === profileId) {
        set({ currentProfile: { ...currentProfile, ...updates } });
      }

      await get().loadProfiles();
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  },
}));

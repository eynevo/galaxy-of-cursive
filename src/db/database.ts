import Dexie, { type EntityTable } from 'dexie';
import type {
  Profile,
  LetterProgress,
  PracticeAttempt,
  Session,
  Streak,
  StarBalance,
  UnlockedReward,
  AppSettings,
} from '../types';

// Database class
class CursiveGalaxyDatabase extends Dexie {
  profiles!: EntityTable<Profile, 'id'>;
  letterProgress!: EntityTable<LetterProgress, 'profileId'>;
  practiceAttempts!: EntityTable<PracticeAttempt, 'id'>;
  sessions!: EntityTable<Session, 'id'>;
  streaks!: EntityTable<Streak, 'profileId'>;
  starBalances!: EntityTable<StarBalance, 'profileId'>;
  unlockedRewards!: EntityTable<UnlockedReward, 'profileId'>;
  settings!: EntityTable<AppSettings, 'id'>;

  constructor() {
    super('CursiveGalaxy');

    this.version(1).stores({
      profiles: 'id, name, createdAt, lastActiveAt',
      letterProgress: '[profileId+letterId], profileId, status, category',
      practiceAttempts: 'id, profileId, letterId, timestamp',
      sessions: 'id, profileId, startTime',
      streaks: 'profileId',
      starBalances: 'profileId',
      unlockedRewards: '[profileId+rewardId], profileId',
      settings: '++id',
    });
  }
}

// Database instance
export const db = new CursiveGalaxyDatabase();

// Profile operations
export async function getAllProfiles(): Promise<Profile[]> {
  return db.profiles.orderBy('lastActiveAt').reverse().toArray();
}

export async function getProfile(id: string): Promise<Profile | undefined> {
  return db.profiles.get(id);
}

export async function createProfile(profile: Profile): Promise<string> {
  return db.profiles.add(profile);
}

export async function updateProfile(id: string, updates: Partial<Profile>): Promise<number> {
  return db.profiles.update(id, updates);
}

export async function deleteProfile(id: string): Promise<void> {
  await db.transaction('rw', [
    db.profiles,
    db.letterProgress,
    db.practiceAttempts,
    db.sessions,
    db.streaks,
    db.starBalances,
    db.unlockedRewards,
  ], async () => {
    await db.profiles.delete(id);
    await db.letterProgress.where('profileId').equals(id).delete();
    await db.practiceAttempts.where('profileId').equals(id).delete();
    await db.sessions.where('profileId').equals(id).delete();
    await db.streaks.where('profileId').equals(id).delete();
    await db.starBalances.where('profileId').equals(id).delete();
    await db.unlockedRewards.where('profileId').equals(id).delete();
  });
}

// Letter unlock order (pedagogically ordered)
export const LOWERCASE_UNLOCK_ORDER = [
  'c', 'o', 'a', 'd', // Oval-based letters first
  'e', 'i', 'u', 'w', // Simple strokes
  'n', 'm', 'v', 'x', // Bridges and crosses
  't', 'l', 'h', 'k', 'b', // Tall letters
  's', 'r', 'p', // Moderate complexity
  'j', 'g', 'y', 'q', // Descenders
  'f', 'z', // Complex letters
];

export const UPPERCASE_UNLOCK_ORDER = [
  'C', 'O', 'L', 'I', // Simple shapes
  'U', 'V', 'W', 'T', // Similar strokes
  'A', 'N', 'M', 'X', // Diagonal strokes
  'E', 'F', 'H', 'K', // Horizontal connections
  'S', 'B', 'D', 'P', 'R', // Curves
  'G', 'Q', 'J', 'Y', // Complex curves
  'Z', // Final
];

// Initialize progress for a new profile
export async function initializeProfileProgress(profileId: string): Promise<void> {
  const DEFAULT_TOLERANCE = 0.4; // 40% deviation allowed

  // Initialize lowercase letters
  for (let i = 0; i < LOWERCASE_UNLOCK_ORDER.length; i++) {
    const letterId = LOWERCASE_UNLOCK_ORDER[i];
    await db.letterProgress.put({
      profileId,
      letterId,
      letterCase: 'lowercase',
      category: getLetterCategory(letterId),
      status: i === 0 ? 'learning' : 'locked',
      currentTolerance: DEFAULT_TOLERANCE,
      masteryScore: 0,
      totalAttempts: 0,
      successfulAttempts: 0,
      consecutiveSuccesses: 0,
      consecutiveFailures: 0,
      lastPracticedAt: null,
      strokeDemoWatched: false,
    });
  }

  // Initialize uppercase letters (all locked initially)
  for (const letterId of UPPERCASE_UNLOCK_ORDER) {
    await db.letterProgress.put({
      profileId,
      letterId,
      letterCase: 'uppercase',
      category: getLetterCategory(letterId),
      status: 'locked',
      currentTolerance: DEFAULT_TOLERANCE,
      masteryScore: 0,
      totalAttempts: 0,
      successfulAttempts: 0,
      consecutiveSuccesses: 0,
      consecutiveFailures: 0,
      lastPracticedAt: null,
      strokeDemoWatched: false,
    });
  }

  // Initialize star balance
  await db.starBalances.put({
    profileId,
    totalStars: 0,
    lifetimeStars: 0,
  });

  // Initialize streak
  await db.streaks.put({
    profileId,
    currentStreak: 0,
    longestStreak: 0,
    lastPracticeDate: null,
  });
}

function getLetterCategory(letterId: string): 'basic' | 'loops' | 'tails' | 'complex' {
  const lower = letterId.toLowerCase();
  if (['c', 'o', 'a', 'd', 'g', 'q'].includes(lower)) return 'basic';
  if (['b', 'e', 'f', 'h', 'k', 'l'].includes(lower)) return 'loops';
  if (['g', 'j', 'p', 'q', 'y', 'z'].includes(lower)) return 'tails';
  return 'complex';
}

// Letter progress operations
export async function getLetterProgress(profileId: string): Promise<LetterProgress[]> {
  return db.letterProgress.where('profileId').equals(profileId).toArray();
}

export async function getLetterProgressById(
  profileId: string,
  letterId: string
): Promise<LetterProgress | undefined> {
  return db.letterProgress.get({ profileId, letterId });
}

export async function updateLetterProgress(
  profileId: string,
  letterId: string,
  updates: Partial<LetterProgress>
): Promise<number> {
  return db.letterProgress.where({ profileId, letterId }).modify(updates);
}

// Practice attempts
export async function savePracticeAttempt(attempt: PracticeAttempt): Promise<string> {
  return db.practiceAttempts.add(attempt);
}

export async function getRecentAttempts(
  profileId: string,
  limit = 10
): Promise<PracticeAttempt[]> {
  return db.practiceAttempts
    .where('profileId')
    .equals(profileId)
    .reverse()
    .sortBy('timestamp')
    .then(attempts => attempts.slice(0, limit));
}

// Streak operations
export async function getStreak(profileId: string): Promise<Streak | undefined> {
  return db.streaks.get(profileId);
}

export async function updateStreak(profileId: string, updates: Partial<Streak>): Promise<number> {
  return db.streaks.update(profileId, updates);
}

// Star balance operations
export async function getStarBalance(profileId: string): Promise<StarBalance | undefined> {
  return db.starBalances.get(profileId);
}

export async function updateStarBalance(
  profileId: string,
  updates: Partial<StarBalance>
): Promise<number> {
  return db.starBalances.update(profileId, updates);
}

// Settings operations
export async function getSettings(): Promise<AppSettings | undefined> {
  const all = await db.settings.toArray();
  return all[0];
}

export async function saveSettings(settings: AppSettings): Promise<number | undefined> {
  if (settings.id) {
    return db.settings.update(settings.id, settings);
  }
  const id = await db.settings.add(settings);
  return id;
}

export async function initializeSettings(): Promise<AppSettings> {
  const existing = await getSettings();
  if (existing) return existing;

  const defaultSettings: AppSettings = {
    parentPin: '1234',
    soundEnabled: true,
    hapticEnabled: true,
    breakReminderMinutes: 15,
    showStrokeGuides: true,
    adaptiveEnabled: true,
  };

  await db.settings.add(defaultSettings);
  return defaultSettings;
}

// Unlocked rewards
export async function getUnlockedRewards(profileId: string): Promise<UnlockedReward[]> {
  return db.unlockedRewards.where('profileId').equals(profileId).toArray();
}

export async function unlockReward(profileId: string, rewardId: string): Promise<void> {
  await db.unlockedRewards.put({
    profileId,
    rewardId,
    unlockedAt: new Date(),
  });
}

import { create } from 'zustand';
import type {
  LetterProgress,
  Streak,
  StarBalance,
  PracticeAttempt,
  StreakMilestone,
  LetterId,
  LetterCase,
} from '../types';
import {
  getLetterProgress,
  updateLetterProgress,
  getStreak,
  updateStreak,
  getStarBalance,
  updateStarBalance,
  savePracticeAttempt,
  getRecentAttempts,
  LOWERCASE_UNLOCK_ORDER,
  UPPERCASE_UNLOCK_ORDER,
} from '../db/database';

// Streak milestones
export const STREAK_MILESTONES: StreakMilestone[] = [
  { days: 3, bonus: 10, message: '3 Day Streak!' },
  { days: 7, bonus: 25, message: 'Week Warrior!' },
  { days: 14, bonus: 50, message: '2 Week Champion!' },
  { days: 30, bonus: 100, message: 'Monthly Master!' },
];

// Adaptive difficulty constants
const ADAPTIVE_CONFIG = {
  minTolerance: 0.15,
  maxTolerance: 0.5,
  startTolerance: 0.4,
  successThreshold: 3,
  failureThreshold: 2,
  adjustmentStep: 0.05,
};

interface ProgressState {
  letterProgress: LetterProgress[];
  streak: Streak | null;
  starBalance: StarBalance | null;
  recentAttempts: PracticeAttempt[];
  isLoading: boolean;

  loadProgress: (profileId: string) => Promise<void>;

  // Letter progression
  watchStrokeDemo: (profileId: string, letterId: LetterId) => Promise<void>;
  recordAttempt: (attempt: PracticeAttempt) => Promise<void>;
  updateLetterMastery: (profileId: string, letterId: LetterId, score: number, passed: boolean) => Promise<void>;
  unlockNextLetter: (profileId: string, currentCase: LetterCase) => Promise<LetterId | null>;

  // Stars & rewards
  addStars: (profileId: string, amount: number) => Promise<void>;
  updateDailyStreak: (profileId: string) => Promise<StreakMilestone | null>;

  // Adaptive difficulty
  getLetterTolerance: (letterId: LetterId) => number;
  adjustTolerance: (profileId: string, letterId: LetterId, passed: boolean) => Promise<number>;
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  letterProgress: [],
  streak: null,
  starBalance: null,
  recentAttempts: [],
  isLoading: false,

  loadProgress: async (profileId: string) => {
    set({ isLoading: true });
    try {
      const [letterProgress, streak, starBalance, recentAttempts] = await Promise.all([
        getLetterProgress(profileId),
        getStreak(profileId),
        getStarBalance(profileId),
        getRecentAttempts(profileId),
      ]);

      set({
        letterProgress,
        streak: streak || null,
        starBalance: starBalance || null,
        recentAttempts,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      console.error('Error loading progress:', error);
    }
  },

  watchStrokeDemo: async (profileId: string, letterId: LetterId) => {
    await updateLetterProgress(profileId, letterId, { strokeDemoWatched: true });

    const { letterProgress } = get();
    set({
      letterProgress: letterProgress.map(lp =>
        lp.profileId === profileId && lp.letterId === letterId
          ? { ...lp, strokeDemoWatched: true }
          : lp
      ),
    });
  },

  recordAttempt: async (attempt: PracticeAttempt) => {
    await savePracticeAttempt(attempt);

    const { recentAttempts } = get();
    set({
      recentAttempts: [attempt, ...recentAttempts].slice(0, 10),
    });
  },

  updateLetterMastery: async (profileId: string, letterId: LetterId, score: number, passed: boolean) => {
    const { letterProgress } = get();
    const progress = letterProgress.find(
      lp => lp.profileId === profileId && lp.letterId === letterId
    );

    if (!progress) return;

    const updates: Partial<LetterProgress> = {
      totalAttempts: progress.totalAttempts + 1,
      successfulAttempts: progress.successfulAttempts + (passed ? 1 : 0),
      consecutiveSuccesses: passed ? progress.consecutiveSuccesses + 1 : 0,
      consecutiveFailures: passed ? 0 : progress.consecutiveFailures + 1,
      lastPracticedAt: new Date(),
      masteryScore: Math.max(progress.masteryScore, score),
    };

    // Update status based on mastery
    if (score >= 90 && progress.status !== 'mastered') {
      updates.status = 'mastered';
    } else if (progress.status === 'learning') {
      updates.status = 'practicing';
    }

    await updateLetterProgress(profileId, letterId, updates);

    set({
      letterProgress: letterProgress.map(lp =>
        lp.profileId === profileId && lp.letterId === letterId
          ? { ...lp, ...updates }
          : lp
      ),
    });

    // If mastered, unlock next letter
    if (updates.status === 'mastered') {
      await get().unlockNextLetter(profileId, progress.letterCase);
    }
  },

  unlockNextLetter: async (profileId: string, currentCase: LetterCase) => {
    const { letterProgress } = get();
    const unlockOrder = currentCase === 'lowercase' ? LOWERCASE_UNLOCK_ORDER : UPPERCASE_UNLOCK_ORDER;

    // Find first locked letter in the sequence
    for (const letterId of unlockOrder) {
      const progress = letterProgress.find(
        lp => lp.profileId === profileId && lp.letterId === letterId
      );

      if (progress && progress.status === 'locked') {
        await updateLetterProgress(profileId, letterId, { status: 'learning' });

        set({
          letterProgress: letterProgress.map(lp =>
            lp.profileId === profileId && lp.letterId === letterId
              ? { ...lp, status: 'learning' }
              : lp
          ),
        });

        return letterId;
      }
    }

    // If all lowercase mastered, unlock first uppercase
    if (currentCase === 'lowercase') {
      const allLowercaseMastered = LOWERCASE_UNLOCK_ORDER.every(id => {
        const progress = letterProgress.find(
          lp => lp.profileId === profileId && lp.letterId === id
        );
        return progress?.status === 'mastered';
      });

      if (allLowercaseMastered) {
        const firstUppercase = UPPERCASE_UNLOCK_ORDER[0];
        await updateLetterProgress(profileId, firstUppercase, { status: 'learning' });

        set({
          letterProgress: letterProgress.map(lp =>
            lp.profileId === profileId && lp.letterId === firstUppercase
              ? { ...lp, status: 'learning' }
              : lp
          ),
        });

        return firstUppercase;
      }
    }

    return null;
  },

  addStars: async (profileId: string, amount: number) => {
    const { starBalance } = get();
    if (!starBalance) return;

    const updated = {
      ...starBalance,
      totalStars: starBalance.totalStars + amount,
      lifetimeStars: starBalance.lifetimeStars + amount,
    };

    await updateStarBalance(profileId, updated);
    set({ starBalance: updated });
  },

  updateDailyStreak: async (profileId: string) => {
    const { streak } = get();
    if (!streak) return null;

    const today = new Date().toISOString().split('T')[0];
    if (streak.lastPracticeDate === today) return null;

    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const previousStreak = streak.currentStreak;

    let newStreak: Streak;
    if (streak.lastPracticeDate === yesterday) {
      // Continue streak
      newStreak = {
        ...streak,
        currentStreak: streak.currentStreak + 1,
        longestStreak: Math.max(streak.longestStreak, streak.currentStreak + 1),
        lastPracticeDate: today,
      };
    } else {
      // Streak broken, reset
      newStreak = {
        ...streak,
        currentStreak: 1,
        lastPracticeDate: today,
      };
    }

    await updateStreak(profileId, newStreak);
    set({ streak: newStreak });

    // Check for milestone
    for (const milestone of STREAK_MILESTONES) {
      if (newStreak.currentStreak >= milestone.days && previousStreak < milestone.days) {
        await get().addStars(profileId, milestone.bonus);
        return milestone;
      }
    }

    return null;
  },

  getLetterTolerance: (letterId: LetterId) => {
    const { letterProgress } = get();
    const progress = letterProgress.find(lp => lp.letterId === letterId);
    return progress?.currentTolerance ?? ADAPTIVE_CONFIG.startTolerance;
  },

  adjustTolerance: async (profileId: string, letterId: LetterId, passed: boolean) => {
    const { letterProgress } = get();
    const progress = letterProgress.find(
      lp => lp.profileId === profileId && lp.letterId === letterId
    );

    if (!progress) return ADAPTIVE_CONFIG.startTolerance;

    let newTolerance = progress.currentTolerance;

    // Tighten after consecutive successes
    if (passed && progress.consecutiveSuccesses >= ADAPTIVE_CONFIG.successThreshold - 1) {
      newTolerance = Math.max(
        ADAPTIVE_CONFIG.minTolerance,
        progress.currentTolerance - ADAPTIVE_CONFIG.adjustmentStep
      );
    }
    // Loosen after consecutive failures
    else if (!passed && progress.consecutiveFailures >= ADAPTIVE_CONFIG.failureThreshold - 1) {
      newTolerance = Math.min(
        ADAPTIVE_CONFIG.maxTolerance,
        progress.currentTolerance + ADAPTIVE_CONFIG.adjustmentStep
      );
    }

    if (newTolerance !== progress.currentTolerance) {
      await updateLetterProgress(profileId, letterId, { currentTolerance: newTolerance });

      set({
        letterProgress: letterProgress.map(lp =>
          lp.profileId === profileId && lp.letterId === letterId
            ? { ...lp, currentTolerance: newTolerance }
            : lp
        ),
      });
    }

    return newTolerance;
  },
}));

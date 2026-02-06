// Letter identifiers
export type LetterId = string; // 'a', 'A', 'b', 'B', etc.
export type LetterCase = 'lowercase' | 'uppercase';
export type LetterCategory = 'basic' | 'loops' | 'tails' | 'complex' | 'simple' | 'humps';
export type LetterStatus = 'locked' | 'learning' | 'practicing' | 'mastered';

// Profile
export interface Profile {
  id: string;
  name: string;
  avatarId: string;
  currentCase: LetterCase;
  adaptiveMode: boolean;
  baseTolerance: number; // 0.15 (strict) to 0.5 (forgiving)
  createdAt: Date;
  lastActiveAt: Date;
}

// Letter progress tracking
export interface LetterProgress {
  profileId: string;
  letterId: LetterId;
  letterCase: LetterCase;
  category: LetterCategory;
  status: LetterStatus;
  currentTolerance: number;
  masteryScore: number; // 0-100
  totalAttempts: number;
  successfulAttempts: number;
  consecutiveSuccesses: number;
  consecutiveFailures: number;
  lastPracticedAt: Date | null;
  strokeDemoWatched: boolean;
}

// Practice attempt
export interface PracticeAttempt {
  id: string;
  profileId: string;
  letterId: LetterId;
  timestamp: Date;
  strokes: StrokeData[];
  matchScore: number; // 0-100
  toleranceUsed: number;
  passed: boolean;
  timeToComplete: number; // ms
}

// Stroke data from drawing
export interface StrokeData {
  points: Point[];
  startTime: number;
  endTime: number;
  pressure?: number[];
}

// Point in canvas coordinates
export interface Point {
  x: number;
  y: number;
  t?: number; // timestamp
  pressure?: number;
}

// Daily streak tracking
export interface Streak {
  profileId: string;
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate: string | null; // 'YYYY-MM-DD' format
}

// Star balance
export interface StarBalance {
  profileId: string;
  totalStars: number;
  lifetimeStars: number;
}

// App settings
export interface AppSettings {
  id?: number;
  parentPin: string;
  soundEnabled: boolean;
  hapticEnabled: boolean;
  breakReminderMinutes: number;
  showStrokeGuides: boolean;
  adaptiveEnabled: boolean;
}

// Unlocked reward
export interface UnlockedReward {
  profileId: string;
  rewardId: string;
  unlockedAt: Date;
}

// Session tracking
export interface Session {
  id: string;
  profileId: string;
  startTime: Date;
  endTime?: Date;
  lettersCompleted: number;
  starsEarned: number;
}

// Letter template definition
export interface LetterTemplate {
  id: LetterId;
  letterCase: LetterCase;
  category: LetterCategory;
  name: string;
  strokes: StrokePath[];
  boundingBox: BoundingBox;
  connections: ConnectionPoints;
  difficulty: number; // 1-5
}

// Stroke path definition
export interface StrokePath {
  order: number;
  type: 'bezier' | 'arc' | 'line';
  points: PathPoint[];
  direction: 'cw' | 'ccw' | 'linear';
}

// Path point with optional bezier controls
export interface PathPoint {
  x: number;
  y: number;
  controlX1?: number;
  controlY1?: number;
  controlX2?: number;
  controlY2?: number;
}

// Bounding box for letter positioning
export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
  baseline: number;
  midline: number;
  topline: number;
  descender: number;
}

// Connection points for letter linking
export interface ConnectionPoints {
  entry: Point;
  exit: Point;
}

// Validation result
export interface ValidationResult {
  matchScore: number; // 0-100
  passed: boolean;
  strokeAnalysis: StrokeAnalysis[];
  suggestions: string[];
}

// Individual stroke analysis
export interface StrokeAnalysis {
  strokeIndex: number;
  pathDeviation: number;
  directionCorrect: boolean;
  orderCorrect: boolean;
}

// Validation configuration
export interface ValidationConfig {
  tolerance: number;
  strokeOrderStrict: boolean;
  directionStrict: boolean;
  timingWeight: number;
}

// Adaptive difficulty configuration
export interface AdaptiveConfig {
  minTolerance: number;
  maxTolerance: number;
  startTolerance: number;
  successThreshold: number;
  failureThreshold: number;
  adjustmentStep: number;
}

// Streak milestone
export interface StreakMilestone {
  days: number;
  bonus: number;
  message: string;
}

// Avatar definition
export interface Avatar {
  id: string;
  emoji: string;
  name: string;
}

// Reward definition
export interface Reward {
  id: string;
  name: string;
  description: string;
  emoji: string;
  unlockCondition: UnlockCondition;
}

// Unlock condition types
export type UnlockCondition =
  | { type: 'letter_mastery'; letterId: LetterId }
  | { type: 'star_threshold'; stars: number }
  | { type: 'streak'; days: number }
  | { type: 'total_letters'; count: number };

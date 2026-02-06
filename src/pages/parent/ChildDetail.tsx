import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageContainer, PageHeader, PageContent, Button } from '../../components/common';
import { useProfileStore } from '../../stores/profileStore';
import { useSettingsStore } from '../../stores/settingsStore';
import { useProgressStore } from '../../stores/progressStore';

export function ChildDetail() {
  const { profileId } = useParams<{ profileId: string }>();
  const navigate = useNavigate();

  const profiles = useProfileStore(state => state.profiles);
  const updateProfileSettings = useProfileStore(state => state.updateProfileSettings);
  const removeProfile = useProfileStore(state => state.removeProfile);
  const isPinVerified = useSettingsStore(state => state.isPinVerified);

  const letterProgress = useProgressStore(state => state.letterProgress);
  const streak = useProgressStore(state => state.streak);
  const starBalance = useProgressStore(state => state.starBalance);
  const loadProgress = useProgressStore(state => state.loadProgress);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const profile = profiles.find(p => p.id === profileId);

  useEffect(() => {
    if (!isPinVerified) {
      navigate('/parent/pin');
      return;
    }
    if (!profile) {
      navigate('/parent/dashboard');
      return;
    }
    loadProgress(profile.id);
  }, [isPinVerified, profile, loadProgress, navigate]);

  if (!profile) return null;

  // Calculate stats
  const profileProgress = letterProgress.filter(lp => lp.profileId === profile.id);
  const totalLetters = profileProgress.length;
  const masteredLetters = profileProgress.filter(lp => lp.status === 'mastered').length;
  const practicingLetters = profileProgress.filter(lp => lp.status === 'practicing').length;
  const learningLetters = profileProgress.filter(lp => lp.status === 'learning').length;

  const totalAttempts = profileProgress.reduce((sum, lp) => sum + lp.totalAttempts, 0);
  const successfulAttempts = profileProgress.reduce((sum, lp) => sum + lp.successfulAttempts, 0);
  const successRate = totalAttempts > 0 ? Math.round((successfulAttempts / totalAttempts) * 100) : 0;

  const avgTolerance = profileProgress.length > 0
    ? profileProgress.reduce((sum, lp) => sum + lp.currentTolerance, 0) / profileProgress.length
    : 0.4;

  const handleToleranceChange = async (value: number) => {
    await updateProfileSettings(profile.id, { baseTolerance: value });
  };

  const handleAdaptiveModeToggle = async () => {
    await updateProfileSettings(profile.id, { adaptiveMode: !profile.adaptiveMode });
  };

  const handleDelete = async () => {
    await removeProfile(profile.id);
    navigate('/parent/dashboard');
  };

  return (
    <PageContainer>
      <PageHeader
        title={profile.name}
        onBack={() => navigate('/parent/dashboard')}
      />

      <PageContent className="p-6 pb-32">
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Progress Overview */}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4">Progress Overview</h2>
            <div className="grid grid-cols-2 gap-3">
              <StatCard
                label="Letters Mastered"
                value={masteredLetters}
                total={totalLetters}
                color="var(--color-success)"
              />
              <StatCard
                label="Success Rate"
                value={`${successRate}%`}
                subtitle={`${successfulAttempts}/${totalAttempts} attempts`}
                color="var(--color-primary)"
              />
              <StatCard
                label="Current Streak"
                value={streak?.currentStreak ?? 0}
                subtitle={`Best: ${streak?.longestStreak ?? 0} days`}
                color="var(--color-secondary)"
              />
              <StatCard
                label="Total Stars"
                value={starBalance?.lifetimeStars ?? 0}
                subtitle={`Current: ${starBalance?.totalStars ?? 0}`}
                color="#fbbf24"
              />
            </div>
          </section>

          {/* Letter Progress */}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4">Letter Progress</h2>
            <div className="bg-[var(--color-surface)] rounded-xl p-4 space-y-3">
              <ProgressBar
                label="Mastered"
                value={masteredLetters}
                total={totalLetters}
                color="var(--color-success)"
              />
              <ProgressBar
                label="Practicing"
                value={practicingLetters}
                total={totalLetters}
                color="var(--color-primary)"
              />
              <ProgressBar
                label="Learning"
                value={learningLetters}
                total={totalLetters}
                color="var(--color-secondary)"
              />
            </div>
          </section>

          {/* Difficulty Settings */}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4">Difficulty Settings</h2>
            <div className="bg-[var(--color-surface)] rounded-xl p-4 space-y-4">
              {/* Adaptive Mode Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Adaptive Difficulty</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Automatically adjusts based on performance
                  </p>
                </div>
                <motion.button
                  className={`w-14 h-8 rounded-full p-1 transition-colors ${
                    profile.adaptiveMode
                      ? 'bg-[var(--color-primary)]'
                      : 'bg-[var(--color-surface-elevated)]'
                  }`}
                  onClick={handleAdaptiveModeToggle}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="w-6 h-6 rounded-full bg-white shadow"
                    animate={{ x: profile.adaptiveMode ? 22 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>

              {/* Base Tolerance Slider */}
              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-white font-medium">Base Tolerance</p>
                  <p className="text-[var(--color-primary)] font-mono">
                    {Math.round(profile.baseTolerance * 100)}%
                  </p>
                </div>
                <input
                  type="range"
                  min="15"
                  max="50"
                  value={profile.baseTolerance * 100}
                  onChange={(e) => handleToleranceChange(parseInt(e.target.value) / 100)}
                  className="w-full h-2 bg-[var(--color-surface-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--color-primary)]"
                />
                <div className="flex justify-between mt-1 text-xs text-[var(--color-text-secondary)]">
                  <span>Strict (15%)</span>
                  <span>Forgiving (50%)</span>
                </div>
              </div>

              {/* Current Average */}
              <div className="pt-2 border-t border-[var(--color-surface-elevated)]">
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Current average tolerance: <span className="text-white font-mono">{Math.round(avgTolerance * 100)}%</span>
                </p>
                {profile.adaptiveMode && (
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                    Tolerance adjusts per letter based on consecutive successes/failures
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Danger Zone */}
          <section>
            <h2 className="text-lg font-semibold text-red-400 mb-4">Danger Zone</h2>
            <div className="bg-[var(--color-surface)] rounded-xl p-4">
              {!showDeleteConfirm ? (
                <Button
                  variant="ghost"
                  fullWidth
                  onClick={() => setShowDeleteConfirm(true)}
                >
                  <span className="text-red-400">Delete Profile</span>
                </Button>
              ) : (
                <div className="space-y-3">
                  <p className="text-[var(--color-text-secondary)] text-center">
                    Are you sure? This will delete all progress for {profile.name}.
                  </p>
                  <div className="flex gap-3">
                    <Button
                      variant="ghost"
                      fullWidth
                      onClick={() => setShowDeleteConfirm(false)}
                    >
                      Cancel
                    </Button>
                    <motion.button
                      className="flex-1 py-3 rounded-xl bg-red-500/20 text-red-400 font-semibold"
                      whileTap={{ scale: 0.98 }}
                      onClick={handleDelete}
                    >
                      Delete
                    </motion.button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </motion.div>
      </PageContent>
    </PageContainer>
  );
}

interface StatCardProps {
  label: string;
  value: number | string;
  total?: number;
  subtitle?: string;
  color: string;
}

function StatCard({ label, value, total, subtitle, color }: StatCardProps) {
  return (
    <div className="bg-[var(--color-surface)] rounded-xl p-4">
      <p className="text-xs text-[var(--color-text-secondary)] mb-1">{label}</p>
      <p className="text-2xl font-bold" style={{ color }}>
        {value}
        {total !== undefined && (
          <span className="text-lg text-[var(--color-text-secondary)]">/{total}</span>
        )}
      </p>
      {subtitle && (
        <p className="text-xs text-[var(--color-text-secondary)] mt-1">{subtitle}</p>
      )}
    </div>
  );
}

interface ProgressBarProps {
  label: string;
  value: number;
  total: number;
  color: string;
}

function ProgressBar({ label, value, total, color }: ProgressBarProps) {
  const percentage = total > 0 ? (value / total) * 100 : 0;

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-[var(--color-text-secondary)]">{label}</span>
        <span className="text-white">{value}</span>
      </div>
      <div className="h-2 bg-[var(--color-surface-elevated)] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

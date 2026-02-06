import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageContainer, PageHeader, PageContent, Button, Avatar, StarDisplay } from '../components/common';
import { useProfileStore } from '../stores/profileStore';
import { useProgressStore } from '../stores/progressStore';
import { useSettingsStore } from '../stores/settingsStore';

export function MainMenu() {
  const navigate = useNavigate();
  const currentProfile = useProfileStore(state => state.currentProfile);
  const clearCurrentProfile = useProfileStore(state => state.clearCurrentProfile);
  const starBalance = useProgressStore(state => state.starBalance);
  const loadProgress = useProgressStore(state => state.loadProgress);
  const startSession = useSettingsStore(state => state.startSession);

  useEffect(() => {
    if (currentProfile) {
      loadProgress(currentProfile.id);
      startSession();
    }
  }, [currentProfile, loadProgress, startSession]);

  if (!currentProfile) {
    navigate('/profiles');
    return null;
  }

  const menuItems = [
    {
      id: 'galaxy',
      title: 'Letter Galaxy',
      description: 'Explore and learn letters',
      emoji: '🌌',
      path: '/galaxy',
      color: 'var(--color-primary)',
    },
    {
      id: 'practice',
      title: 'Quick Practice',
      description: 'Practice your letters',
      emoji: '✍️',
      path: '/freewrite',
      color: 'var(--color-secondary)',
    },
    {
      id: 'collection',
      title: 'My Letters',
      description: 'View mastered letters',
      emoji: '📚',
      path: '/collection',
      color: 'var(--color-accent)',
    },
  ];

  return (
    <PageContainer>
      <PageHeader
        title="Cursive Galaxy"
        onBack={() => {
          clearCurrentProfile();
          navigate('/profiles');
        }}
        rightElement={<StarDisplay count={starBalance?.totalStars ?? 0} size="sm" />}
      />

      <PageContent className="p-6">
        <motion.div
          className="flex items-center gap-4 mb-8 p-4 rounded-2xl bg-[var(--color-surface)]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Avatar avatarId={currentProfile.avatarId} size="lg" />
          <div>
            <p className="text-xl font-semibold text-white">Hi, {currentProfile.name}!</p>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Ready to practice today?
            </p>
          </div>
        </motion.div>

        <div className="space-y-4">
          {menuItems.map((item, index) => (
            <motion.button
              key={item.id}
              className="w-full flex items-center gap-4 p-5 rounded-2xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] transition-all"
              style={{ borderLeft: `4px solid ${item.color}` }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(item.path)}
            >
              <div className="text-4xl">{item.emoji}</div>
              <div className="text-left flex-1">
                <p className="text-lg font-semibold text-white">{item.title}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[var(--color-text-secondary)]"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </motion.button>
          ))}
        </div>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Button
            variant="ghost"
            fullWidth
            onClick={() => navigate('/parent/pin')}
          >
            Parent Settings
          </Button>
        </motion.div>
      </PageContent>
    </PageContainer>
  );
}

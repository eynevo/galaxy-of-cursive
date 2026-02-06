import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageContainer, PageHeader, PageContent } from '../components/common';
import { useProfileStore } from '../stores/profileStore';
import { useProgressStore } from '../stores/progressStore';
import { LOWERCASE_UNLOCK_ORDER, UPPERCASE_UNLOCK_ORDER } from '../db/database';

export function LetterGalaxy() {
  const navigate = useNavigate();
  const currentProfile = useProfileStore(state => state.currentProfile);
  const letterProgress = useProgressStore(state => state.letterProgress);

  if (!currentProfile) {
    navigate('/profiles');
    return null;
  }

  const currentCase = currentProfile.currentCase;
  const letters = currentCase === 'lowercase' ? LOWERCASE_UNLOCK_ORDER : UPPERCASE_UNLOCK_ORDER;

  const getLetterStatus = (letterId: string) => {
    const progress = letterProgress.find(
      lp => lp.profileId === currentProfile.id && lp.letterId === letterId
    );
    return progress?.status ?? 'locked';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'mastered':
        return 'var(--color-success)';
      case 'practicing':
        return 'var(--color-secondary)';
      case 'learning':
        return 'var(--color-primary)';
      default:
        return 'var(--color-text-secondary)';
    }
  };

  const handleLetterClick = (letterId: string) => {
    const status = getLetterStatus(letterId);
    if (status === 'locked') return;
    navigate(`/lesson/${letterId}`);
  };

  return (
    <PageContainer>
      <PageHeader title="Letter Galaxy" onBack={() => navigate('/menu')} />

      <PageContent className="p-6">
        <motion.p
          className="text-center text-[var(--color-text-secondary)] mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Tap a letter to start learning!
        </motion.p>

        <div className="grid grid-cols-5 gap-3 max-w-md mx-auto">
          {letters.map((letterId, index) => {
            const status = getLetterStatus(letterId);
            const isLocked = status === 'locked';

            return (
              <motion.button
                key={letterId}
                className={`
                  aspect-square flex items-center justify-center
                  text-2xl font-bold rounded-xl
                  transition-all
                  ${isLocked ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
                `}
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderWidth: 2,
                  borderStyle: 'solid',
                  borderColor: isLocked ? 'transparent' : getStatusColor(status),
                }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.02 }}
                whileTap={isLocked ? undefined : { scale: 0.9 }}
                onClick={() => handleLetterClick(letterId)}
                disabled={isLocked}
              >
                {letterId}
                {status === 'mastered' && (
                  <span className="absolute -top-1 -right-1 text-xs">⭐</span>
                )}
              </motion.button>
            );
          })}
        </div>

        <motion.div
          className="mt-8 flex justify-center gap-6 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: 'var(--color-primary)' }}
            />
            <span className="text-[var(--color-text-secondary)]">Learning</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: 'var(--color-secondary)' }}
            />
            <span className="text-[var(--color-text-secondary)]">Practicing</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: 'var(--color-success)' }}
            />
            <span className="text-[var(--color-text-secondary)]">Mastered</span>
          </div>
        </motion.div>
      </PageContent>
    </PageContainer>
  );
}

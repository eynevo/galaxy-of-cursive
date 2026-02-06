import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageContainer, PageHeader, PageContent } from '../components/common';
import { useProfileStore } from '../stores/profileStore';
import { useProgressStore } from '../stores/progressStore';

export function Collection() {
  const navigate = useNavigate();
  const currentProfile = useProfileStore(state => state.currentProfile);
  const letterProgress = useProgressStore(state => state.letterProgress);

  if (!currentProfile) {
    navigate('/profiles');
    return null;
  }

  const masteredLetters = letterProgress.filter(
    lp => lp.profileId === currentProfile.id && lp.status === 'mastered'
  );

  const lowercaseMastered = masteredLetters.filter(lp => lp.letterCase === 'lowercase');
  const uppercaseMastered = masteredLetters.filter(lp => lp.letterCase === 'uppercase');

  return (
    <PageContainer>
      <PageHeader title="My Letters" onBack={() => navigate('/menu')} />

      <PageContent className="p-6">
        {masteredLetters.length === 0 ? (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-6xl mb-4">📚</div>
            <p className="text-xl text-white mb-2">No letters mastered yet</p>
            <p className="text-[var(--color-text-secondary)]">
              Keep practicing to add letters to your collection!
            </p>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {lowercaseMastered.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-white mb-4">
                  Lowercase ({lowercaseMastered.length}/26)
                </h2>
                <div className="flex flex-wrap gap-3">
                  {lowercaseMastered.map((lp, index) => (
                    <motion.div
                      key={lp.letterId}
                      className="w-14 h-14 flex items-center justify-center text-2xl font-bold rounded-xl bg-[var(--color-surface)] border-2 border-[var(--color-success)]"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {lp.letterId}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {uppercaseMastered.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-white mb-4">
                  Uppercase ({uppercaseMastered.length}/26)
                </h2>
                <div className="flex flex-wrap gap-3">
                  {uppercaseMastered.map((lp, index) => (
                    <motion.div
                      key={lp.letterId}
                      className="w-14 h-14 flex items-center justify-center text-2xl font-bold rounded-xl bg-[var(--color-surface)] border-2 border-[var(--color-success)]"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {lp.letterId}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </PageContent>
    </PageContainer>
  );
}

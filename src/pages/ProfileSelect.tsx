import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageContainer, PageContent, Button, Avatar } from '../components/common';
import { useProfileStore } from '../stores/profileStore';

export function ProfileSelect() {
  const navigate = useNavigate();
  const profiles = useProfileStore(state => state.profiles);
  const setCurrentProfile = useProfileStore(state => state.setCurrentProfile);

  const handleSelectProfile = async (profileId: string) => {
    await setCurrentProfile(profileId);
    navigate('/menu');
  };

  return (
    <PageContainer>
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <motion.h1
          className="text-3xl font-bold text-white mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Who's Learning Today?
        </motion.h1>

        <motion.p
          className="text-[var(--color-text-secondary)] mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Choose your profile
        </motion.p>

        <PageContent className="w-full max-w-md">
          <div className="space-y-4">
            {profiles.map((profile, index) => (
              <motion.button
                key={profile.id}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleSelectProfile(profile.id)}
              >
                <Avatar avatarId={profile.avatarId} size="lg" />
                <div className="text-left flex-1">
                  <p className="text-xl font-semibold text-white">{profile.name}</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {profile.currentCase === 'lowercase' ? 'Learning lowercase' : 'Learning uppercase'}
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              variant="secondary"
              fullWidth
              onClick={() => navigate('/create-profile')}
            >
              + Add New Learner
            </Button>
          </motion.div>
        </PageContent>
      </div>
    </PageContainer>
  );
}

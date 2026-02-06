import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageContainer, PageHeader, PageContent, Button } from '../../components/common';
import { useProfileStore } from '../../stores/profileStore';
import { useSettingsStore } from '../../stores/settingsStore';

export function ParentDashboard() {
  const navigate = useNavigate();
  const profiles = useProfileStore(state => state.profiles);
  const isPinVerified = useSettingsStore(state => state.isPinVerified);
  const clearPinVerification = useSettingsStore(state => state.clearPinVerification);

  // Redirect if not verified
  if (!isPinVerified) {
    navigate('/parent/pin');
    return null;
  }

  const handleLogout = () => {
    clearPinVerification();
    navigate('/menu');
  };

  return (
    <PageContainer>
      <PageHeader
        title="Parent Dashboard"
        onBack={() => {
          clearPinVerification();
          navigate('/menu');
        }}
      />

      <PageContent className="p-6">
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Learner Profiles</h2>
            <div className="space-y-3">
              {profiles.map(profile => (
                <motion.button
                  key={profile.id}
                  className="w-full flex items-center justify-between p-4 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] transition-colors"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate(`/parent/child/${profile.id}`)}
                >
                  <div className="text-left">
                    <p className="font-semibold text-white">{profile.name}</p>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      Tolerance: {Math.round(profile.baseTolerance * 100)}%
                    </p>
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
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
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-4">App Settings</h2>
            <Button
              variant="ghost"
              fullWidth
              onClick={() => navigate('/parent/settings')}
            >
              Manage Settings
            </Button>
          </div>

          <div className="pt-4">
            <Button variant="ghost" fullWidth onClick={handleLogout}>
              Exit Parent Mode
            </Button>
          </div>
        </motion.div>
      </PageContent>
    </PageContainer>
  );
}

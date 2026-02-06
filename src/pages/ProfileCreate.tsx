import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageContainer, PageHeader, PageContent, Button, AvatarSelector } from '../components/common';
import { useProfileStore } from '../stores/profileStore';

export function ProfileCreate() {
  const navigate = useNavigate();
  const addProfile = useProfileStore(state => state.addProfile);
  const [name, setName] = useState('');
  const [avatarId, setAvatarId] = useState('rocket');
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    if (!name.trim()) return;

    setIsCreating(true);
    try {
      await addProfile(name.trim(), avatarId);
      navigate('/profiles');
    } catch (error) {
      console.error('Failed to create profile:', error);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <PageContainer>
      <PageHeader title="New Learner" onBack={() => navigate('/profiles')} />

      <PageContent className="p-6">
        <motion.div
          className="max-w-md mx-auto space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
              What's your name?
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter name"
              className="w-full px-4 py-3 rounded-xl bg-[var(--color-surface)] text-white placeholder:text-[var(--color-text-secondary)] border border-transparent focus:border-[var(--color-primary)] focus:outline-none transition-colors"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm text-[var(--color-text-secondary)] mb-4">
              Choose your avatar
            </label>
            <AvatarSelector selectedId={avatarId} onSelect={setAvatarId} />
          </div>

          <Button
            fullWidth
            onClick={handleCreate}
            disabled={!name.trim() || isCreating}
          >
            {isCreating ? 'Creating...' : 'Start Learning!'}
          </Button>
        </motion.div>
      </PageContent>
    </PageContainer>
  );
}

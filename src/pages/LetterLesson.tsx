import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageContainer, PageHeader, PageContent, Button } from '../components/common';
import { DemoPlayer } from '../components/practice/DemoPlayer';
import { getLetterTemplate } from '../data/letters';
import { useProfileStore } from '../stores/profileStore';
import { useProgressStore } from '../stores/progressStore';
import { useAudio } from '../hooks/useAudio';

export function LetterLesson() {
  const { letterId } = useParams<{ letterId: string }>();
  const navigate = useNavigate();
  const { play } = useAudio();

  const currentProfile = useProfileStore(state => state.currentProfile);
  const watchStrokeDemo = useProgressStore(state => state.watchStrokeDemo);
  const letterProgress = useProgressStore(state => state.letterProgress);

  const letter = letterId ? getLetterTemplate(letterId) : undefined;

  const progress = letterProgress.find(
    lp => lp.profileId === currentProfile?.id && lp.letterId === letterId
  );

  useEffect(() => {
    if (!currentProfile || !letter) {
      navigate('/galaxy');
    }
  }, [currentProfile, letter, navigate]);

  if (!letter || !currentProfile) {
    return null;
  }

  const handleDemoComplete = async () => {
    if (!progress?.strokeDemoWatched) {
      await watchStrokeDemo(currentProfile.id, letter.id);
      play('complete');
    }
  };

  const handleStartPractice = () => {
    navigate(`/practice/${letter.id}`);
  };

  return (
    <PageContainer>
      <PageHeader
        title={letter.name}
        onBack={() => navigate('/galaxy')}
      />

      <PageContent className="p-6 flex flex-col items-center">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="text-8xl font-serif mb-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {letter.id}
          </motion.div>
          <p className="text-[var(--color-text-secondary)]">
            {letter.strokes.length} stroke{letter.strokes.length > 1 ? 's' : ''}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <DemoPlayer
            letter={letter}
            width={280}
            height={280}
            onComplete={handleDemoComplete}
          />
        </motion.div>

        <motion.div
          className="mt-8 space-y-4 w-full max-w-xs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-[var(--color-surface)] rounded-xl p-4">
            <h3 className="font-semibold text-white mb-2">Tips:</h3>
            <ul className="text-sm text-[var(--color-text-secondary)] space-y-1">
              <li>• Watch the demo to see the stroke order</li>
              <li>• Start from the numbered positions</li>
              <li>• Follow the direction of each stroke</li>
              <li>• Take your time - accuracy matters!</li>
            </ul>
          </div>

          <Button fullWidth onClick={handleStartPractice}>
            Start Practice
          </Button>
        </motion.div>
      </PageContent>
    </PageContainer>
  );
}

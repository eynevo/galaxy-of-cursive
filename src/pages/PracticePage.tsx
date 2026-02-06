import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PageContainer, PageHeader, PageContent, Button, StarBurst } from '../components/common';
import { PracticeCanvas } from '../components/practice/PracticeCanvas';
import { ToolBar } from '../components/practice/ToolBar';
import { getLetterTemplate } from '../data/letters';
import { useProfileStore } from '../stores/profileStore';
import { useProgressStore } from '../stores/progressStore';
import { usePracticeStore } from '../stores/practiceStore';
import { useSettingsStore } from '../stores/settingsStore';
import { useAudio } from '../hooks/useAudio';
import { useHaptics } from '../hooks/useHaptics';
import { validateDrawing } from '../utils/validation';
import type { ValidationResult } from '../types';

export function PracticePage() {
  const { letterId } = useParams<{ letterId: string }>();
  const navigate = useNavigate();
  const { play } = useAudio();
  const { vibrate } = useHaptics();

  const currentProfile = useProfileStore(state => state.currentProfile);
  const settings = useSettingsStore(state => state.settings);

  const updateLetterMastery = useProgressStore(state => state.updateLetterMastery);
  const addStars = useProgressStore(state => state.addStars);
  const adjustTolerance = useProgressStore(state => state.adjustTolerance);
  const getLetterTolerance = useProgressStore(state => state.getLetterTolerance);
  const updateDailyStreak = useProgressStore(state => state.updateDailyStreak);

  const currentStrokes = usePracticeStore(state => state.currentStrokes);
  const clearCanvas = usePracticeStore(state => state.clearCanvas);
  const undoLastStroke = usePracticeStore(state => state.undoLastStroke);
  const setCurrentLetter = usePracticeStore(state => state.setCurrentLetter);

  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showStarBurst, setShowStarBurst] = useState(false);
  const [starsEarned, setStarsEarned] = useState(0);

  const letter = letterId ? getLetterTemplate(letterId) : undefined;

  const tolerance = letterId ? getLetterTolerance(letterId) : 0.4;

  useEffect(() => {
    if (!currentProfile || !letter) {
      navigate('/galaxy');
      return;
    }

    setCurrentLetter(letter);
    clearCanvas();

    return () => {
      clearCanvas();
    };
  }, [currentProfile, letter, navigate, setCurrentLetter, clearCanvas]);

  const handleCheck = useCallback(async () => {
    if (!letter || !currentProfile || currentStrokes.length === 0) return;

    // Validate drawing
    const result = validateDrawing(currentStrokes, letter, 350, 350, tolerance);
    setValidationResult(result);
    setShowResult(true);

    if (result.passed) {
      play('correct');
      vibrate('success');

      // Calculate stars earned
      const stars = Math.ceil(result.matchScore / 20); // 1-5 stars based on score
      setStarsEarned(stars);
      setShowStarBurst(true);

      // Update progress
      await updateLetterMastery(currentProfile.id, letter.id, result.matchScore, true);
      await addStars(currentProfile.id, stars);
      await adjustTolerance(currentProfile.id, letter.id, true);

      // Check streak
      const milestone = await updateDailyStreak(currentProfile.id);
      if (milestone) {
        play('streak');
      }
    } else {
      play('incorrect');
      vibrate('error');
      await adjustTolerance(currentProfile.id, letter.id, false);
    }
  }, [
    letter,
    currentProfile,
    currentStrokes,
    tolerance,
    play,
    vibrate,
    updateLetterMastery,
    addStars,
    adjustTolerance,
    updateDailyStreak,
  ]);

  const handleTryAgain = () => {
    clearCanvas();
    setValidationResult(null);
    setShowResult(false);
    setShowStarBurst(false);
  };

  const handleNext = () => {
    navigate('/galaxy');
  };

  const handleHint = () => {
    navigate(`/lesson/${letterId}`);
  };

  if (!letter || !currentProfile) {
    return null;
  }

  return (
    <PageContainer>
      <PageHeader
        title={`Practice: ${letter.id}`}
        onBack={() => navigate('/galaxy')}
      />

      <PageContent className="p-4 flex flex-col items-center">
        {/* Tolerance indicator */}
        <motion.div
          className="mb-2 text-xs text-[var(--color-text-secondary)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Accuracy: {Math.round((1 - tolerance) * 100)}% required
        </motion.div>

        {/* Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <PracticeCanvas
            letter={letter}
            showGuides={settings?.showStrokeGuides ?? true}
            showTemplate={true}
            templateOpacity={0.35}
            showStrokeNumbers={settings?.showStrokeGuides ?? true}
            width={350}
            height={350}
          />
        </motion.div>

        {/* Toolbar */}
        <motion.div
          className="mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ToolBar
            onUndo={undoLastStroke}
            onClear={clearCanvas}
            onHint={handleHint}
            canUndo={currentStrokes.length > 0}
            canClear={currentStrokes.length > 0}
          />
        </motion.div>

        {/* Check button */}
        {!showResult && (
          <motion.div
            className="mt-6 w-full max-w-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              fullWidth
              onClick={handleCheck}
              disabled={currentStrokes.length === 0}
            >
              Check My Letter
            </Button>
          </motion.div>
        )}

        {/* Result overlay */}
        <AnimatePresence>
          {showResult && validationResult && (
            <motion.div
              className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-[var(--color-background)] rounded-3xl p-6 max-w-sm w-full"
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
              >
                <div className="text-center">
                  <motion.div
                    className="text-6xl mb-4"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    {validationResult.passed ? '🌟' : '💪'}
                  </motion.div>

                  <h2 className="text-2xl font-bold text-white mb-2">
                    {validationResult.passed ? 'Great Job!' : 'Keep Trying!'}
                  </h2>

                  <p className="text-4xl font-bold text-[var(--color-primary)] mb-4">
                    {validationResult.matchScore}%
                  </p>

                  {validationResult.suggestions.length > 0 && (
                    <p className="text-[var(--color-text-secondary)] text-sm mb-6">
                      {validationResult.suggestions[0]}
                    </p>
                  )}

                  <div className="space-y-3">
                    {validationResult.passed ? (
                      <>
                        <Button fullWidth onClick={handleNext}>
                          Continue
                        </Button>
                        <Button variant="ghost" fullWidth onClick={handleTryAgain}>
                          Practice Again
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button fullWidth onClick={handleTryAgain}>
                          Try Again
                        </Button>
                        <Button variant="ghost" fullWidth onClick={handleHint}>
                          Watch Demo
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Star burst animation */}
        <AnimatePresence>
          {showStarBurst && (
            <StarBurst
              count={starsEarned}
              onComplete={() => setShowStarBurst(false)}
            />
          )}
        </AnimatePresence>
      </PageContent>
    </PageContainer>
  );
}

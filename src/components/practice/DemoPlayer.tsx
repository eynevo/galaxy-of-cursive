import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import type { LetterTemplate } from '../../types';
import { renderTemplate, renderGuideLines } from '../../utils/strokeRenderer';

interface DemoPlayerProps {
  letter: LetterTemplate;
  width?: number;
  height?: number;
  autoPlay?: boolean;
  onComplete?: () => void;
}

export function DemoPlayer({
  letter,
  width = 250,
  height = 250,
  autoPlay = false,
  onComplete,
}: DemoPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [progress, setProgress] = useState(0);
  const animationRef = useRef<number | null>(null);

  const startAnimation = useCallback(() => {
    setIsPlaying(true);
    setProgress(0);

    const duration = letter.strokes.length * 1500; // 1.5s per stroke
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min(1, elapsed / duration);
      setProgress(newProgress);

      if (newProgress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setIsPlaying(false);
        onComplete?.();
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  }, [letter.strokes.length, onComplete]);

  const stopAnimation = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Render canvas with current progress
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle DPI
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.fillStyle = '#0f0f23';
    ctx.fillRect(0, 0, width, height);

    // Render guide lines
    renderGuideLines(ctx, width, height);

    // Render template with animated progress
    renderTemplate(ctx, letter, width, height, {
      color: 'rgba(139, 92, 246, 0.8)',
      opacity: progress > 0 ? 1 : 0.4,
      showStrokeNumbers: true,
    });

    // Draw animated cursor if playing
    if (isPlaying && progress > 0 && progress < 1) {
      const totalStrokes = letter.strokes.length;
      const currentStrokeIdx = Math.floor(progress * totalStrokes);
      const strokeProgress = (progress * totalStrokes) - currentStrokeIdx;

      // Get current stroke path and calculate cursor position
      const stroke = letter.strokes[currentStrokeIdx];
      if (stroke && stroke.points.length > 0) {
        const pointIndex = Math.floor(strokeProgress * (stroke.points.length - 1));
        const point = stroke.points[Math.min(pointIndex, stroke.points.length - 1)];

        // Draw a "pen" indicator at the current position
        const scaleX = width / 100;
        const scaleY = height / 100;
        ctx.beginPath();
        ctx.arc(point.x * scaleX, point.y * scaleY, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#ec4899';
        ctx.fill();
      }
    }
  }, [letter, width, height, progress, isPlaying]);

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas
        ref={canvasRef}
        className="rounded-xl border-2 border-[var(--color-surface-elevated)]"
      />

      <motion.button
        className={`
          px-6 py-3 rounded-xl font-semibold
          ${isPlaying
            ? 'bg-[var(--color-secondary)] text-white'
            : 'bg-[var(--color-primary)] text-white'
          }
          transition-colors
        `}
        whileTap={{ scale: 0.95 }}
        onClick={isPlaying ? stopAnimation : startAnimation}
      >
        {isPlaying ? 'Stop' : 'Watch Demo'}
      </motion.button>
    </div>
  );
}

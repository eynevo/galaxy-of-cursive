import { useRef, useEffect, useCallback } from 'react';
import type { LetterTemplate, Point } from '../../types';
import { useCanvasInput } from '../../hooks/useCanvasInput';
import { usePracticeStore } from '../../stores/practiceStore';
import { useHaptics } from '../../hooks/useHaptics';
import {
  renderUserStrokes,
  renderTemplate,
  renderGuideLines,
} from '../../utils/strokeRenderer';

interface PracticeCanvasProps {
  letter: LetterTemplate;
  showGuides?: boolean;
  showTemplate?: boolean;
  templateOpacity?: number;
  showStrokeNumbers?: boolean;
  width?: number;
  height?: number;
  onDrawingChange?: () => void;
}

export function PracticeCanvas({
  letter,
  showGuides = true,
  showTemplate = true,
  templateOpacity = 0.4,
  showStrokeNumbers = false,
  width = 350,
  height = 350,
  onDrawingChange,
}: PracticeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const currentStrokes = usePracticeStore(state => state.currentStrokes);
  const currentStroke = usePracticeStore(state => state.currentStroke);
  const startStroke = usePracticeStore(state => state.startStroke);
  const addPoint = usePracticeStore(state => state.addPoint);
  const endStroke = usePracticeStore(state => state.endStroke);

  const { vibrate } = useHaptics();

  // Handle stroke events
  const handleStrokeStart = useCallback(
    (point: Point) => {
      vibrate('light');
      startStroke(point);
    },
    [startStroke, vibrate]
  );

  const handleStrokeMove = useCallback(
    (point: Point) => {
      addPoint(point);
    },
    [addPoint]
  );

  const handleStrokeEnd = useCallback(() => {
    vibrate('selection');
    endStroke();
    onDrawingChange?.();
  }, [endStroke, onDrawingChange, vibrate]);

  // Set up canvas input handling
  useCanvasInput({
    canvasRef,
    onStrokeStart: handleStrokeStart,
    onStrokeMove: handleStrokeMove,
    onStrokeEnd: handleStrokeEnd,
    enabled: true,
  });

  // Render canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = 'var(--color-background, #0f0f23)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Render guide lines
    if (showGuides) {
      renderGuideLines(ctx, canvas.width, canvas.height);
    }

    // Render template
    if (showTemplate) {
      renderTemplate(ctx, letter, canvas.width, canvas.height, {
        opacity: templateOpacity,
        showStrokeNumbers,
      });
    }

    // Render user strokes
    renderUserStrokes(ctx, currentStrokes, currentStroke, {
      color: '#ffffff',
      lineWidth: 4,
      smoothing: true,
    });
  }, [letter, showGuides, showTemplate, templateOpacity, showStrokeNumbers, currentStrokes, currentStroke]);

  // Handle high DPI displays
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
    }
  }, [width, height]);

  return (
    <canvas
      ref={canvasRef}
      className="practice-canvas rounded-2xl border-2 border-[var(--color-surface-elevated)] bg-[var(--color-background)]"
      style={{ touchAction: 'none' }}
    />
  );
}

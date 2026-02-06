import { create } from 'zustand';
import type { LetterTemplate, StrokeData, Point, ValidationResult } from '../types';

interface PracticeState {
  // Current session state
  currentLetter: LetterTemplate | null;
  isDrawing: boolean;
  currentStrokes: StrokeData[];
  currentStroke: Point[] | null;
  strokeStartTime: number | null;

  // Validation state
  isValidating: boolean;
  lastValidationResult: ValidationResult | null;

  // Demo state
  isDemoPlaying: boolean;
  demoProgress: number;

  // Actions
  setCurrentLetter: (letter: LetterTemplate | null) => void;

  // Drawing
  startStroke: (point: Point) => void;
  addPoint: (point: Point) => void;
  endStroke: () => void;
  clearCanvas: () => void;
  undoLastStroke: () => void;

  // Demo
  playDemo: () => void;
  pauseDemo: () => void;
  resetDemo: () => void;
  setDemoProgress: (progress: number) => void;

  // Validation
  setValidationResult: (result: ValidationResult | null) => void;
  setIsValidating: (isValidating: boolean) => void;

  // Reset
  resetPractice: () => void;
}

export const usePracticeStore = create<PracticeState>((set, get) => ({
  currentLetter: null,
  isDrawing: false,
  currentStrokes: [],
  currentStroke: null,
  strokeStartTime: null,
  isValidating: false,
  lastValidationResult: null,
  isDemoPlaying: false,
  demoProgress: 0,

  setCurrentLetter: (letter) => {
    set({
      currentLetter: letter,
      currentStrokes: [],
      currentStroke: null,
      lastValidationResult: null,
      demoProgress: 0,
      isDemoPlaying: false,
    });
  },

  startStroke: (point) => {
    set({
      isDrawing: true,
      currentStroke: [point],
      strokeStartTime: Date.now(),
    });
  },

  addPoint: (point) => {
    const { currentStroke, isDrawing } = get();
    if (!isDrawing || !currentStroke) return;

    set({
      currentStroke: [...currentStroke, point],
    });
  },

  endStroke: () => {
    const { currentStroke, currentStrokes, strokeStartTime } = get();

    if (currentStroke && currentStroke.length > 1) {
      const strokeData: StrokeData = {
        points: currentStroke,
        startTime: strokeStartTime || Date.now(),
        endTime: Date.now(),
      };

      set({
        currentStrokes: [...currentStrokes, strokeData],
        isDrawing: false,
        currentStroke: null,
        strokeStartTime: null,
      });
    } else {
      set({
        isDrawing: false,
        currentStroke: null,
        strokeStartTime: null,
      });
    }
  },

  clearCanvas: () => {
    set({
      currentStrokes: [],
      currentStroke: null,
      lastValidationResult: null,
      isDrawing: false,
    });
  },

  undoLastStroke: () => {
    const { currentStrokes } = get();
    if (currentStrokes.length > 0) {
      set({
        currentStrokes: currentStrokes.slice(0, -1),
        lastValidationResult: null,
      });
    }
  },

  playDemo: () => {
    set({ isDemoPlaying: true });
  },

  pauseDemo: () => {
    set({ isDemoPlaying: false });
  },

  resetDemo: () => {
    set({
      isDemoPlaying: false,
      demoProgress: 0,
    });
  },

  setDemoProgress: (progress) => {
    set({ demoProgress: progress });
  },

  setValidationResult: (result) => {
    set({ lastValidationResult: result });
  },

  setIsValidating: (isValidating) => {
    set({ isValidating });
  },

  resetPractice: () => {
    set({
      currentLetter: null,
      isDrawing: false,
      currentStrokes: [],
      currentStroke: null,
      strokeStartTime: null,
      isValidating: false,
      lastValidationResult: null,
      isDemoPlaying: false,
      demoProgress: 0,
    });
  },
}));

import type { LetterTemplate } from '../../types';

// D'Nealian cursive uppercase letters
// Coordinate system: 100x100 normalized grid
// Baseline: y=75, Midline: y=50, Topline: y=25, Descender: y=100

export const uppercaseLetters: Record<string, LetterTemplate> = {
  A: {
    id: 'A',
    letterCase: 'uppercase',
    category: 'basic',
    name: 'Uppercase A',
    difficulty: 3,
    boundingBox: { x: 5, y: 20, width: 55, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 10, y: 75 },
          { x: 30, y: 25, controlX1: 18, controlY1: 50 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 30, y: 25 },
          { x: 50, y: 75, controlX1: 42, controlY1: 50 },
          { x: 58, y: 75, controlX1: 54, controlY1: 78 },
        ],
      },
      {
        order: 3,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 18, y: 55 },
          { x: 42, y: 55 },
        ],
      },
    ],
    connections: { entry: { x: 5, y: 75 }, exit: { x: 58, y: 75 } },
  },

  B: {
    id: 'B',
    letterCase: 'uppercase',
    category: 'loops',
    name: 'Uppercase B',
    difficulty: 3,
    boundingBox: { x: 10, y: 20, width: 45, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 15, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 15, y: 25 },
          { x: 35, y: 28, controlX1: 25, controlY1: 25, controlX2: 32, controlY2: 25 },
          { x: 40, y: 38, controlX1: 40, controlY1: 30, controlX2: 40, controlY2: 34 },
          { x: 35, y: 48, controlX1: 40, controlY1: 44, controlX2: 38, controlY2: 48 },
          { x: 15, y: 50, controlX1: 28, controlY1: 50 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 15, y: 50 },
          { x: 38, y: 52, controlX1: 28, controlY1: 50, controlX2: 35, controlY2: 50 },
          { x: 45, y: 62, controlX1: 45, controlY1: 54, controlX2: 45, controlY2: 58 },
          { x: 38, y: 75, controlX1: 45, controlY1: 70, controlX2: 42, controlY2: 75 },
          { x: 55, y: 75, controlX1: 45, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  C: {
    id: 'C',
    letterCase: 'uppercase',
    category: 'basic',
    name: 'Uppercase C',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 45, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 50, y: 32 },
          { x: 35, y: 25, controlX1: 45, controlY1: 25, controlX2: 40, controlY2: 23 },
          { x: 18, y: 40, controlX1: 25, controlY1: 25, controlX2: 18, controlY2: 30 },
          { x: 18, y: 60, controlX1: 18, controlY1: 48, controlX2: 18, controlY2: 55 },
          { x: 35, y: 75, controlX1: 18, controlY1: 70, controlX2: 25, controlY2: 75 },
          { x: 55, y: 75, controlX1: 45, controlY1: 75 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  D: {
    id: 'D',
    letterCase: 'uppercase',
    category: 'loops',
    name: 'Uppercase D',
    difficulty: 3,
    boundingBox: { x: 10, y: 20, width: 50, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 15, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 15, y: 25 },
          { x: 35, y: 28, controlX1: 25, controlY1: 25, controlX2: 30, controlY2: 25 },
          { x: 50, y: 50, controlX1: 48, controlY1: 32, controlX2: 50, controlY2: 40 },
          { x: 35, y: 75, controlX1: 50, controlY1: 65, controlX2: 45, controlY2: 75 },
          { x: 55, y: 75, controlX1: 45, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  E: {
    id: 'E',
    letterCase: 'uppercase',
    category: 'basic',
    name: 'Uppercase E',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 40, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 15, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 15, y: 25 },
          { x: 45, y: 25 },
        ],
      },
      {
        order: 3,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 38, y: 50 },
        ],
      },
      {
        order: 4,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 45, y: 75 },
          { x: 52, y: 75, controlX1: 48, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 52, y: 75 } },
  },

  F: {
    id: 'F',
    letterCase: 'uppercase',
    category: 'basic',
    name: 'Uppercase F',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 40, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 15, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 15, y: 25 },
          { x: 45, y: 25 },
        ],
      },
      {
        order: 3,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 38, y: 50 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 45, y: 75 } },
  },

  G: {
    id: 'G',
    letterCase: 'uppercase',
    category: 'complex',
    name: 'Uppercase G',
    difficulty: 3,
    boundingBox: { x: 10, y: 20, width: 50, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 50, y: 32 },
          { x: 35, y: 25, controlX1: 45, controlY1: 25, controlX2: 40, controlY2: 23 },
          { x: 18, y: 40, controlX1: 25, controlY1: 25, controlX2: 18, controlY2: 30 },
          { x: 18, y: 60, controlX1: 18, controlY1: 48, controlX2: 18, controlY2: 55 },
          { x: 35, y: 75, controlX1: 18, controlY1: 70, controlX2: 25, controlY2: 75 },
          { x: 48, y: 68, controlX1: 42, controlY1: 75, controlX2: 48, controlY2: 73 },
        ],
      },
      {
        order: 2,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 48, y: 50 },
          { x: 48, y: 68 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 35, y: 50 },
          { x: 48, y: 50 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  H: {
    id: 'H',
    letterCase: 'uppercase',
    category: 'basic',
    name: 'Uppercase H',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 50, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 15, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 45, y: 25 },
          { x: 45, y: 75 },
          { x: 55, y: 75, controlX1: 50, controlY1: 78 },
        ],
      },
      {
        order: 3,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 45, y: 50 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  I: {
    id: 'I',
    letterCase: 'uppercase',
    category: 'simple',
    name: 'Uppercase I',
    difficulty: 1,
    boundingBox: { x: 15, y: 20, width: 30, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 30, y: 25 },
          { x: 30, y: 75 },
          { x: 42, y: 75, controlX1: 36, controlY1: 78 },
        ],
      },
      {
        order: 2,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 20, y: 25 },
          { x: 40, y: 25 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 42, y: 75 } },
  },

  J: {
    id: 'J',
    letterCase: 'uppercase',
    category: 'tails',
    name: 'Uppercase J',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 40, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 20, y: 25 },
          { x: 45, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 35, y: 25 },
          { x: 35, y: 65, controlX1: 35, controlY1: 50 },
          { x: 22, y: 75, controlX1: 35, controlY1: 72, controlX2: 28, controlY2: 75 },
          { x: 50, y: 75, controlX1: 35, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 50, y: 75 } },
  },

  K: {
    id: 'K',
    letterCase: 'uppercase',
    category: 'basic',
    name: 'Uppercase K',
    difficulty: 3,
    boundingBox: { x: 10, y: 20, width: 45, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 15, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 45, y: 25 },
          { x: 15, y: 55, controlX1: 30, controlY1: 40 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 25, y: 45 },
          { x: 48, y: 75, controlX1: 35, controlY1: 60 },
          { x: 55, y: 75, controlX1: 52, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  L: {
    id: 'L',
    letterCase: 'uppercase',
    category: 'simple',
    name: 'Uppercase L',
    difficulty: 1,
    boundingBox: { x: 10, y: 20, width: 40, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 25 },
          { x: 15, y: 75 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 45, y: 75 },
          { x: 52, y: 75, controlX1: 48, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 52, y: 75 } },
  },

  M: {
    id: 'M',
    letterCase: 'uppercase',
    category: 'basic',
    name: 'Uppercase M',
    difficulty: 3,
    boundingBox: { x: 5, y: 20, width: 55, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 10, y: 75 },
          { x: 10, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 10, y: 25 },
          { x: 30, y: 55, controlX1: 18, controlY1: 42 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 30, y: 55 },
          { x: 50, y: 25, controlX1: 42, controlY1: 42 },
        ],
      },
      {
        order: 4,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 50, y: 25 },
          { x: 50, y: 75 },
          { x: 58, y: 75, controlX1: 54, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 5, y: 75 }, exit: { x: 58, y: 75 } },
  },

  N: {
    id: 'N',
    letterCase: 'uppercase',
    category: 'basic',
    name: 'Uppercase N',
    difficulty: 3,
    boundingBox: { x: 10, y: 20, width: 50, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 15, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 25 },
          { x: 48, y: 75, controlX1: 32, controlY1: 50 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 48, y: 75 },
          { x: 48, y: 25 },
          { x: 58, y: 75, controlX1: 54, controlY1: 50 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 58, y: 75 } },
  },

  O: {
    id: 'O',
    letterCase: 'uppercase',
    category: 'basic',
    name: 'Uppercase O',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 50, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 50, y: 35 },
          { x: 35, y: 25, controlX1: 48, controlY1: 28, controlX2: 42, controlY2: 25 },
          { x: 18, y: 45, controlX1: 25, controlY1: 25, controlX2: 18, controlY2: 32 },
          { x: 18, y: 58, controlX1: 18, controlY1: 50, controlX2: 18, controlY2: 54 },
          { x: 35, y: 75, controlX1: 18, controlY1: 68, controlX2: 25, controlY2: 75 },
          { x: 50, y: 60, controlX1: 45, controlY1: 75, controlX2: 50, controlY2: 68 },
          { x: 50, y: 35, controlX1: 50, controlY1: 48 },
          { x: 58, y: 75, controlX1: 55, controlY1: 55 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 58, y: 75 } },
  },

  P: {
    id: 'P',
    letterCase: 'uppercase',
    category: 'loops',
    name: 'Uppercase P',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 40, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 15, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 15, y: 25 },
          { x: 35, y: 28, controlX1: 25, controlY1: 25, controlX2: 32, controlY2: 25 },
          { x: 42, y: 40, controlX1: 42, controlY1: 32, controlX2: 42, controlY2: 36 },
          { x: 35, y: 52, controlX1: 42, controlY1: 48, controlX2: 40, controlY2: 52 },
          { x: 15, y: 55, controlX1: 28, controlY1: 55 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 48, y: 75 } },
  },

  Q: {
    id: 'Q',
    letterCase: 'uppercase',
    category: 'complex',
    name: 'Uppercase Q',
    difficulty: 3,
    boundingBox: { x: 10, y: 20, width: 55, height: 65, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 50, y: 35 },
          { x: 35, y: 25, controlX1: 48, controlY1: 28, controlX2: 42, controlY2: 25 },
          { x: 18, y: 45, controlX1: 25, controlY1: 25, controlX2: 18, controlY2: 32 },
          { x: 18, y: 58, controlX1: 18, controlY1: 50, controlX2: 18, controlY2: 54 },
          { x: 35, y: 75, controlX1: 18, controlY1: 68, controlX2: 25, controlY2: 75 },
          { x: 50, y: 60, controlX1: 45, controlY1: 75, controlX2: 50, controlY2: 68 },
          { x: 50, y: 35, controlX1: 50, controlY1: 48 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 38, y: 62 },
          { x: 55, y: 80, controlX1: 48, controlY1: 72 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 60, y: 75 } },
  },

  R: {
    id: 'R',
    letterCase: 'uppercase',
    category: 'loops',
    name: 'Uppercase R',
    difficulty: 3,
    boundingBox: { x: 10, y: 20, width: 45, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 15, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 15, y: 25 },
          { x: 35, y: 28, controlX1: 25, controlY1: 25, controlX2: 32, controlY2: 25 },
          { x: 42, y: 40, controlX1: 42, controlY1: 32, controlX2: 42, controlY2: 36 },
          { x: 35, y: 52, controlX1: 42, controlY1: 48, controlX2: 40, controlY2: 52 },
          { x: 15, y: 52, controlX1: 28, controlY1: 52 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 28, y: 52 },
          { x: 48, y: 75, controlX1: 38, controlY1: 65 },
          { x: 55, y: 75, controlX1: 52, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  S: {
    id: 'S',
    letterCase: 'uppercase',
    category: 'complex',
    name: 'Uppercase S',
    difficulty: 3,
    boundingBox: { x: 10, y: 20, width: 40, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 45, y: 32 },
          { x: 35, y: 25, controlX1: 42, controlY1: 25, controlX2: 38, controlY2: 23 },
          { x: 20, y: 35, controlX1: 28, controlY1: 25, controlX2: 20, controlY2: 28 },
          { x: 35, y: 48, controlX1: 20, controlY1: 42, controlX2: 28, controlY2: 48 },
          { x: 45, y: 58, controlX1: 42, controlY1: 48, controlX2: 45, controlY2: 52 },
          { x: 32, y: 75, controlX1: 45, controlY1: 68, controlX2: 40, controlY2: 75 },
          { x: 52, y: 75, controlX1: 40, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 52, y: 75 } },
  },

  T: {
    id: 'T',
    letterCase: 'uppercase',
    category: 'simple',
    name: 'Uppercase T',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 45, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 10, y: 25 },
          { x: 50, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 30, y: 25 },
          { x: 30, y: 75 },
          { x: 42, y: 75, controlX1: 36, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 42, y: 75 } },
  },

  U: {
    id: 'U',
    letterCase: 'uppercase',
    category: 'simple',
    name: 'Uppercase U',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 50, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 25 },
          { x: 15, y: 60, controlX1: 15, controlY1: 45 },
          { x: 32, y: 75, controlX1: 15, controlY1: 70, controlX2: 22, controlY2: 75 },
          { x: 48, y: 60, controlX1: 42, controlY1: 75, controlX2: 48, controlY2: 70 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 48, y: 25 },
          { x: 48, y: 75, controlX1: 48, controlY1: 55 },
          { x: 58, y: 75, controlX1: 54, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 58, y: 75 } },
  },

  V: {
    id: 'V',
    letterCase: 'uppercase',
    category: 'simple',
    name: 'Uppercase V',
    difficulty: 2,
    boundingBox: { x: 5, y: 20, width: 50, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 10, y: 25 },
          { x: 30, y: 75, controlX1: 18, controlY1: 50 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 30, y: 75 },
          { x: 50, y: 25, controlX1: 42, controlY1: 50 },
          { x: 58, y: 75, controlX1: 56, controlY1: 50 },
        ],
      },
    ],
    connections: { entry: { x: 5, y: 75 }, exit: { x: 58, y: 75 } },
  },

  W: {
    id: 'W',
    letterCase: 'uppercase',
    category: 'simple',
    name: 'Uppercase W',
    difficulty: 3,
    boundingBox: { x: 5, y: 20, width: 60, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 8, y: 25 },
          { x: 18, y: 75, controlX1: 12, controlY1: 50 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 18, y: 75 },
          { x: 32, y: 40, controlX1: 24, controlY1: 55 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 32, y: 40 },
          { x: 46, y: 75, controlX1: 40, controlY1: 55 },
        ],
      },
      {
        order: 4,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 46, y: 75 },
          { x: 58, y: 25, controlX1: 52, controlY1: 50 },
          { x: 65, y: 75, controlX1: 62, controlY1: 50 },
        ],
      },
    ],
    connections: { entry: { x: 5, y: 75 }, exit: { x: 65, y: 75 } },
  },

  X: {
    id: 'X',
    letterCase: 'uppercase',
    category: 'basic',
    name: 'Uppercase X',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 45, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 12, y: 25 },
          { x: 48, y: 75, controlX1: 30, controlY1: 50 },
          { x: 55, y: 75, controlX1: 52, controlY1: 78 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 48, y: 25 },
          { x: 12, y: 75, controlX1: 30, controlY1: 50 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  Y: {
    id: 'Y',
    letterCase: 'uppercase',
    category: 'basic',
    name: 'Uppercase Y',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 45, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 12, y: 25 },
          { x: 30, y: 50, controlX1: 20, controlY1: 38 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 48, y: 25 },
          { x: 30, y: 50, controlX1: 40, controlY1: 38 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 30, y: 50 },
          { x: 30, y: 75 },
          { x: 42, y: 75, controlX1: 36, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 42, y: 75 } },
  },

  Z: {
    id: 'Z',
    letterCase: 'uppercase',
    category: 'complex',
    name: 'Uppercase Z',
    difficulty: 3,
    boundingBox: { x: 10, y: 20, width: 45, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 12, y: 25 },
          { x: 48, y: 25 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 48, y: 25 },
          { x: 12, y: 75, controlX1: 30, controlY1: 50 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 12, y: 75 },
          { x: 48, y: 75 },
          { x: 55, y: 75, controlX1: 52, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },
};

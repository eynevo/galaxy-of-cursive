import type { LetterTemplate } from '../../types';

// D'Nealian cursive lowercase letters
// Coordinate system: 100x100 normalized grid
// Baseline: y=75, Midline: y=50, Topline: y=25, Descender: y=100

export const lowercaseLetters: Record<string, LetterTemplate> = {
  a: {
    id: 'a',
    letterCase: 'lowercase',
    category: 'basic',
    name: 'Lowercase a',
    difficulty: 2,
    boundingBox: { x: 10, y: 40, width: 50, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 50, y: 50 },
          { x: 50, y: 45, controlX1: 50, controlY1: 42 },
          { x: 35, y: 42, controlX1: 45, controlY1: 40, controlX2: 40, controlY2: 40 },
          { x: 20, y: 50, controlX1: 25, controlY1: 42, controlX2: 20, controlY2: 45 },
          { x: 20, y: 65, controlX1: 20, controlY1: 58, controlX2: 20, controlY2: 62 },
          { x: 35, y: 75, controlX1: 20, controlY1: 72, controlX2: 28, controlY2: 75 },
          { x: 50, y: 70, controlX1: 42, controlY1: 75, controlX2: 48, controlY2: 73 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 50, y: 45 },
          { x: 50, y: 75 },
          { x: 60, y: 75, controlX1: 55, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 60, y: 75 } },
  },

  b: {
    id: 'b',
    letterCase: 'lowercase',
    category: 'loops',
    name: 'Lowercase b',
    difficulty: 3,
    boundingBox: { x: 10, y: 20, width: 45, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 20, y: 25, controlX1: 15, controlY1: 50, controlX2: 18, controlY2: 30 },
          { x: 25, y: 20, controlX1: 22, controlY1: 22, controlX2: 24, controlY2: 20 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 25, y: 20 },
          { x: 20, y: 50, controlX1: 22, controlY1: 35, controlX2: 20, controlY2: 42 },
          { x: 20, y: 75 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 20, y: 55 },
          { x: 35, y: 50, controlX1: 25, controlY1: 50, controlX2: 30, controlY2: 48 },
          { x: 45, y: 60, controlX1: 42, controlY1: 52, controlX2: 45, controlY2: 55 },
          { x: 45, y: 68, controlX1: 45, controlY1: 62, controlX2: 45, controlY2: 65 },
          { x: 35, y: 75, controlX1: 45, controlY1: 73, controlX2: 40, controlY2: 75 },
          { x: 55, y: 75, controlX1: 45, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  c: {
    id: 'c',
    letterCase: 'lowercase',
    category: 'basic',
    name: 'Lowercase c',
    difficulty: 1,
    boundingBox: { x: 10, y: 40, width: 40, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 45, y: 52 },
          { x: 35, y: 45, controlX1: 42, controlY1: 48, controlX2: 38, controlY2: 45 },
          { x: 20, y: 55, controlX1: 25, controlY1: 45, controlX2: 20, controlY2: 48 },
          { x: 20, y: 65, controlX1: 20, controlY1: 58, controlX2: 20, controlY2: 62 },
          { x: 35, y: 75, controlX1: 20, controlY1: 72, controlX2: 28, controlY2: 75 },
          { x: 50, y: 75, controlX1: 42, controlY1: 75 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 50, y: 75 } },
  },

  d: {
    id: 'd',
    letterCase: 'lowercase',
    category: 'basic',
    name: 'Lowercase d',
    difficulty: 2,
    boundingBox: { x: 10, y: 20, width: 50, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 45, y: 50 },
          { x: 35, y: 45, controlX1: 42, controlY1: 45, controlX2: 38, controlY2: 43 },
          { x: 20, y: 55, controlX1: 25, controlY1: 45, controlX2: 20, controlY2: 48 },
          { x: 20, y: 65, controlX1: 20, controlY1: 58, controlX2: 20, controlY2: 62 },
          { x: 35, y: 75, controlX1: 20, controlY1: 72, controlX2: 28, controlY2: 75 },
          { x: 45, y: 70, controlX1: 40, controlY1: 75 },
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
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  e: {
    id: 'e',
    letterCase: 'lowercase',
    category: 'simple',
    name: 'Lowercase e',
    difficulty: 2,
    boundingBox: { x: 10, y: 40, width: 40, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 15, y: 60 },
          { x: 45, y: 60 },
          { x: 45, y: 52, controlX1: 45, controlY1: 55 },
          { x: 35, y: 45, controlX1: 42, controlY1: 48, controlX2: 38, controlY2: 45 },
          { x: 20, y: 55, controlX1: 25, controlY1: 45, controlX2: 20, controlY2: 48 },
          { x: 20, y: 65, controlX1: 20, controlY1: 58, controlX2: 20, controlY2: 62 },
          { x: 35, y: 75, controlX1: 20, controlY1: 72, controlX2: 28, controlY2: 75 },
          { x: 50, y: 75, controlX1: 42, controlY1: 75 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 50, y: 75 } },
  },

  f: {
    id: 'f',
    letterCase: 'lowercase',
    category: 'complex',
    name: 'Lowercase f',
    difficulty: 4,
    boundingBox: { x: 5, y: 20, width: 45, height: 85, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 40, y: 28 },
          { x: 30, y: 22, controlX1: 38, controlY1: 22, controlX2: 35, controlY2: 20 },
          { x: 20, y: 35, controlX1: 22, controlY1: 22, controlX2: 20, controlY2: 28 },
          { x: 20, y: 95, controlX1: 20, controlY1: 50 },
          { x: 10, y: 100, controlX1: 18, controlY1: 100 },
        ],
      },
      {
        order: 2,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 10, y: 50 },
          { x: 35, y: 50 },
        ],
      },
    ],
    connections: { entry: { x: 5, y: 75 }, exit: { x: 35, y: 75 } },
  },

  g: {
    id: 'g',
    letterCase: 'lowercase',
    category: 'tails',
    name: 'Lowercase g',
    difficulty: 3,
    boundingBox: { x: 10, y: 40, width: 50, height: 65, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 45, y: 50 },
          { x: 35, y: 45, controlX1: 42, controlY1: 45, controlX2: 38, controlY2: 43 },
          { x: 20, y: 55, controlX1: 25, controlY1: 45, controlX2: 20, controlY2: 48 },
          { x: 20, y: 65, controlX1: 20, controlY1: 58, controlX2: 20, controlY2: 62 },
          { x: 35, y: 75, controlX1: 20, controlY1: 72, controlX2: 28, controlY2: 75 },
          { x: 45, y: 70, controlX1: 40, controlY1: 75 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 45, y: 45 },
          { x: 45, y: 95, controlX1: 45, controlY1: 85 },
          { x: 30, y: 100, controlX1: 45, controlY1: 100, controlX2: 38, controlY2: 102 },
          { x: 15, y: 95, controlX1: 22, controlY1: 100, controlX2: 18, controlY2: 98 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  h: {
    id: 'h',
    letterCase: 'lowercase',
    category: 'loops',
    name: 'Lowercase h',
    difficulty: 3,
    boundingBox: { x: 10, y: 20, width: 50, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 20, y: 25, controlX1: 15, controlY1: 50, controlX2: 18, controlY2: 30 },
          { x: 25, y: 22, controlX1: 22, controlY1: 22 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 25, y: 22 },
          { x: 20, y: 75, controlX1: 22, controlY1: 45, controlX2: 20, controlY2: 60 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 20, y: 55 },
          { x: 35, y: 48, controlX1: 25, controlY1: 50, controlX2: 30, controlY2: 48 },
          { x: 45, y: 55, controlX1: 40, controlY1: 48, controlX2: 45, controlY2: 50 },
          { x: 45, y: 75, controlX1: 45, controlY1: 62 },
          { x: 55, y: 75, controlX1: 50, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  i: {
    id: 'i',
    letterCase: 'lowercase',
    category: 'simple',
    name: 'Lowercase i',
    difficulty: 1,
    boundingBox: { x: 15, y: 35, width: 30, height: 45, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 20, y: 50 },
          { x: 20, y: 75 },
          { x: 35, y: 75, controlX1: 28, controlY1: 78 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 22, y: 38 },
          { x: 22, y: 40 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 35, y: 75 } },
  },

  j: {
    id: 'j',
    letterCase: 'lowercase',
    category: 'tails',
    name: 'Lowercase j',
    difficulty: 2,
    boundingBox: { x: 10, y: 35, width: 35, height: 70, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 25, y: 50 },
          { x: 25, y: 92, controlX1: 25, controlY1: 80 },
          { x: 15, y: 100, controlX1: 25, controlY1: 98, controlX2: 20, controlY2: 100 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 27, y: 38 },
          { x: 27, y: 40 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 35, y: 75 } },
  },

  k: {
    id: 'k',
    letterCase: 'lowercase',
    category: 'loops',
    name: 'Lowercase k',
    difficulty: 4,
    boundingBox: { x: 10, y: 20, width: 45, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 20, y: 25, controlX1: 15, controlY1: 50, controlX2: 18, controlY2: 30 },
          { x: 25, y: 22, controlX1: 22, controlY1: 22 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 25, y: 22 },
          { x: 20, y: 75, controlX1: 22, controlY1: 45, controlX2: 20, controlY2: 60 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 45, y: 48 },
          { x: 25, y: 58, controlX1: 35, controlY1: 52 },
        ],
      },
      {
        order: 4,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 25, y: 58 },
          { x: 45, y: 75, controlX1: 35, controlY1: 68 },
          { x: 55, y: 75, controlX1: 50, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  l: {
    id: 'l',
    letterCase: 'lowercase',
    category: 'simple',
    name: 'Lowercase l',
    difficulty: 1,
    boundingBox: { x: 15, y: 20, width: 30, height: 60, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 75 },
          { x: 20, y: 25, controlX1: 15, controlY1: 50, controlX2: 18, controlY2: 30 },
          { x: 28, y: 22, controlX1: 24, controlY1: 22 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 28, y: 22 },
          { x: 22, y: 75, controlX1: 25, controlY1: 45, controlX2: 22, controlY2: 60 },
          { x: 35, y: 75, controlX1: 28, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 35, y: 75 } },
  },

  m: {
    id: 'm',
    letterCase: 'lowercase',
    category: 'humps',
    name: 'Lowercase m',
    difficulty: 3,
    boundingBox: { x: 10, y: 40, width: 60, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 15, y: 75 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 15, y: 55 },
          { x: 28, y: 48, controlX1: 20, controlY1: 50, controlX2: 24, controlY2: 48 },
          { x: 35, y: 55, controlX1: 32, controlY1: 48, controlX2: 35, controlY2: 50 },
          { x: 35, y: 75, controlX1: 35, controlY1: 62 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 35, y: 55 },
          { x: 48, y: 48, controlX1: 40, controlY1: 50, controlX2: 44, controlY2: 48 },
          { x: 55, y: 55, controlX1: 52, controlY1: 48, controlX2: 55, controlY2: 50 },
          { x: 55, y: 75, controlX1: 55, controlY1: 62 },
          { x: 65, y: 75, controlX1: 60, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 65, y: 75 } },
  },

  n: {
    id: 'n',
    letterCase: 'lowercase',
    category: 'humps',
    name: 'Lowercase n',
    difficulty: 2,
    boundingBox: { x: 10, y: 40, width: 45, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 15, y: 75 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 15, y: 55 },
          { x: 30, y: 48, controlX1: 20, controlY1: 50, controlX2: 25, controlY2: 48 },
          { x: 40, y: 55, controlX1: 35, controlY1: 48, controlX2: 40, controlY2: 50 },
          { x: 40, y: 75, controlX1: 40, controlY1: 62 },
          { x: 50, y: 75, controlX1: 45, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 50, y: 75 } },
  },

  o: {
    id: 'o',
    letterCase: 'lowercase',
    category: 'basic',
    name: 'Lowercase o',
    difficulty: 1,
    boundingBox: { x: 10, y: 40, width: 45, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 45, y: 52 },
          { x: 35, y: 45, controlX1: 42, controlY1: 48, controlX2: 38, controlY2: 45 },
          { x: 20, y: 55, controlX1: 25, controlY1: 45, controlX2: 20, controlY2: 48 },
          { x: 20, y: 65, controlX1: 20, controlY1: 58, controlX2: 20, controlY2: 62 },
          { x: 35, y: 75, controlX1: 20, controlY1: 72, controlX2: 28, controlY2: 75 },
          { x: 45, y: 68, controlX1: 40, controlY1: 75, controlX2: 45, controlY2: 72 },
          { x: 45, y: 52, controlX1: 45, controlY1: 60 },
          { x: 55, y: 75, controlX1: 50, controlY1: 60, controlX2: 52, controlY2: 70 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 75 } },
  },

  p: {
    id: 'p',
    letterCase: 'lowercase',
    category: 'tails',
    name: 'Lowercase p',
    difficulty: 3,
    boundingBox: { x: 10, y: 40, width: 45, height: 65, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 15, y: 100 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 15, y: 55 },
          { x: 30, y: 48, controlX1: 20, controlY1: 50, controlX2: 25, controlY2: 48 },
          { x: 42, y: 58, controlX1: 38, controlY1: 48, controlX2: 42, controlY2: 52 },
          { x: 42, y: 68, controlX1: 42, controlY1: 62, controlX2: 42, controlY2: 65 },
          { x: 30, y: 75, controlX1: 42, controlY1: 73, controlX2: 36, controlY2: 75 },
          { x: 15, y: 70, controlX1: 22, controlY1: 75, controlX2: 18, controlY2: 73 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 50, y: 75 } },
  },

  q: {
    id: 'q',
    letterCase: 'lowercase',
    category: 'tails',
    name: 'Lowercase q',
    difficulty: 3,
    boundingBox: { x: 10, y: 40, width: 50, height: 65, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 42, y: 50 },
          { x: 32, y: 45, controlX1: 40, controlY1: 45, controlX2: 36, controlY2: 43 },
          { x: 18, y: 55, controlX1: 23, controlY1: 45, controlX2: 18, controlY2: 48 },
          { x: 18, y: 65, controlX1: 18, controlY1: 58, controlX2: 18, controlY2: 62 },
          { x: 32, y: 75, controlX1: 18, controlY1: 72, controlX2: 25, controlY2: 75 },
          { x: 42, y: 70, controlX1: 38, controlY1: 75 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 42, y: 45 },
          { x: 42, y: 95 },
          { x: 55, y: 100, controlX1: 45, controlY1: 100 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 55, y: 100 } },
  },

  r: {
    id: 'r',
    letterCase: 'lowercase',
    category: 'humps',
    name: 'Lowercase r',
    difficulty: 2,
    boundingBox: { x: 10, y: 40, width: 35, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 15, y: 75 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'cw',
        points: [
          { x: 15, y: 55 },
          { x: 28, y: 48, controlX1: 20, controlY1: 50, controlX2: 24, controlY2: 48 },
          { x: 38, y: 52, controlX1: 34, controlY1: 48, controlX2: 38, controlY2: 50 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 40, y: 75 } },
  },

  s: {
    id: 's',
    letterCase: 'lowercase',
    category: 'complex',
    name: 'Lowercase s',
    difficulty: 3,
    boundingBox: { x: 10, y: 40, width: 35, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'ccw',
        points: [
          { x: 38, y: 52 },
          { x: 30, y: 46, controlX1: 36, controlY1: 48, controlX2: 33, controlY2: 46 },
          { x: 20, y: 52, controlX1: 24, controlY1: 46, controlX2: 20, controlY2: 48 },
          { x: 30, y: 60, controlX1: 20, controlY1: 56, controlX2: 24, controlY2: 60 },
          { x: 38, y: 65, controlX1: 34, controlY1: 60, controlX2: 38, controlY2: 62 },
          { x: 28, y: 75, controlX1: 38, controlY1: 72, controlX2: 34, controlY2: 75 },
          { x: 45, y: 75, controlX1: 35, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 45, y: 75 } },
  },

  t: {
    id: 't',
    letterCase: 'lowercase',
    category: 'simple',
    name: 'Lowercase t',
    difficulty: 2,
    boundingBox: { x: 10, y: 25, width: 35, height: 55, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 22, y: 30 },
          { x: 22, y: 72 },
          { x: 35, y: 75, controlX1: 28, controlY1: 78 },
        ],
      },
      {
        order: 2,
        type: 'line',
        direction: 'linear',
        points: [
          { x: 12, y: 50 },
          { x: 35, y: 50 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 40, y: 75 } },
  },

  u: {
    id: 'u',
    letterCase: 'lowercase',
    category: 'simple',
    name: 'Lowercase u',
    difficulty: 2,
    boundingBox: { x: 10, y: 40, width: 45, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 15, y: 68, controlX1: 15, controlY1: 60 },
          { x: 28, y: 75, controlX1: 15, controlY1: 73, controlX2: 22, controlY2: 75 },
          { x: 40, y: 68, controlX1: 34, controlY1: 75, controlX2: 40, controlY2: 73 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 40, y: 50 },
          { x: 40, y: 75 },
          { x: 50, y: 75, controlX1: 45, controlY1: 78 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 50, y: 75 } },
  },

  v: {
    id: 'v',
    letterCase: 'lowercase',
    category: 'humps',
    name: 'Lowercase v',
    difficulty: 2,
    boundingBox: { x: 10, y: 40, width: 40, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 28, y: 75, controlX1: 20, controlY1: 65 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 28, y: 75 },
          { x: 42, y: 50, controlX1: 35, controlY1: 65 },
          { x: 50, y: 75, controlX1: 48, controlY1: 60 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 50, y: 75 } },
  },

  w: {
    id: 'w',
    letterCase: 'lowercase',
    category: 'simple',
    name: 'Lowercase w',
    difficulty: 3,
    boundingBox: { x: 10, y: 40, width: 55, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 12, y: 50 },
          { x: 20, y: 75, controlX1: 15, controlY1: 65 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 20, y: 75 },
          { x: 32, y: 55, controlX1: 25, controlY1: 62 },
        ],
      },
      {
        order: 3,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 32, y: 55 },
          { x: 42, y: 75, controlX1: 36, controlY1: 68 },
        ],
      },
      {
        order: 4,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 42, y: 75 },
          { x: 55, y: 50, controlX1: 48, controlY1: 62 },
          { x: 62, y: 75, controlX1: 60, controlY1: 60 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 62, y: 75 } },
  },

  x: {
    id: 'x',
    letterCase: 'lowercase',
    category: 'humps',
    name: 'Lowercase x',
    difficulty: 3,
    boundingBox: { x: 10, y: 40, width: 40, height: 40, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 40, y: 75, controlX1: 28, controlY1: 62 },
          { x: 48, y: 75, controlX1: 44, controlY1: 78 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 40, y: 50 },
          { x: 15, y: 75, controlX1: 28, controlY1: 62 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 48, y: 75 } },
  },

  y: {
    id: 'y',
    letterCase: 'lowercase',
    category: 'tails',
    name: 'Lowercase y',
    difficulty: 3,
    boundingBox: { x: 10, y: 40, width: 45, height: 65, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 15, y: 68, controlX1: 15, controlY1: 60 },
          { x: 28, y: 75, controlX1: 15, controlY1: 73, controlX2: 22, controlY2: 75 },
          { x: 40, y: 68, controlX1: 34, controlY1: 75, controlX2: 40, controlY2: 73 },
        ],
      },
      {
        order: 2,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 40, y: 50 },
          { x: 40, y: 92, controlX1: 40, controlY1: 80 },
          { x: 25, y: 100, controlX1: 40, controlY1: 98, controlX2: 32, controlY2: 100 },
          { x: 12, y: 95, controlX1: 18, controlY1: 100 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 50, y: 75 } },
  },

  z: {
    id: 'z',
    letterCase: 'lowercase',
    category: 'complex',
    name: 'Lowercase z',
    difficulty: 4,
    boundingBox: { x: 10, y: 40, width: 40, height: 65, baseline: 75, midline: 50, topline: 25, descender: 100 },
    strokes: [
      {
        order: 1,
        type: 'bezier',
        direction: 'linear',
        points: [
          { x: 15, y: 50 },
          { x: 40, y: 50 },
          { x: 15, y: 75, controlX1: 28, controlY1: 62 },
          { x: 15, y: 95, controlX1: 15, controlY1: 85 },
          { x: 25, y: 100, controlX1: 15, controlY1: 100, controlX2: 20, controlY2: 102 },
        ],
      },
    ],
    connections: { entry: { x: 10, y: 75 }, exit: { x: 45, y: 75 } },
  },
};

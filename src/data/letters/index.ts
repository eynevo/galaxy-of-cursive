import type { LetterTemplate, LetterId } from '../../types';
import { lowercaseLetters } from './lowercase';
import { uppercaseLetters } from './uppercase';

// Combined letter templates registry
export const letterTemplates: Record<LetterId, LetterTemplate> = {
  ...lowercaseLetters,
  ...uppercaseLetters,
};

// Get a letter template by ID
export function getLetterTemplate(letterId: LetterId): LetterTemplate | undefined {
  return letterTemplates[letterId];
}

// Get all lowercase templates
export function getLowercaseTemplates(): LetterTemplate[] {
  return Object.values(lowercaseLetters);
}

// Get all uppercase templates
export function getUppercaseTemplates(): LetterTemplate[] {
  return Object.values(uppercaseLetters);
}

// Letter categories for grouping
export const letterCategories = {
  basic: {
    name: 'Circle Friends',
    description: 'Letters that start with a circle',
    letters: ['c', 'o', 'a', 'd', 'g', 'q'],
  },
  simple: {
    name: 'Simple Strokes',
    description: 'Easy letters to start with',
    letters: ['i', 'l', 't', 'u', 'e', 'w'],
  },
  loops: {
    name: 'Loop-de-Loops',
    description: 'Letters with loops',
    letters: ['b', 'f', 'h', 'k', 'l'],
  },
  humps: {
    name: 'Hump Letters',
    description: 'Letters with humps',
    letters: ['n', 'm', 'v', 'x', 'r'],
  },
  tails: {
    name: 'Tail Flyers',
    description: 'Letters with descending tails',
    letters: ['g', 'j', 'p', 'q', 'y', 'z'],
  },
  complex: {
    name: 'Star Captains',
    description: 'Advanced letters',
    letters: ['f', 's', 'z', 'Q', 'Z'],
  },
};

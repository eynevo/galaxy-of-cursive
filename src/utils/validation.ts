import type { Point, StrokeData, LetterTemplate, ValidationResult, StrokeAnalysis } from '../types';
import { getScaledTemplatePoints } from './strokeRenderer';

// Validate user drawing against template
export function validateDrawing(
  userStrokes: StrokeData[],
  template: LetterTemplate,
  canvasWidth: number,
  canvasHeight: number,
  tolerance: number = 0.3 // 30% deviation allowed
): ValidationResult {
  if (userStrokes.length === 0) {
    return {
      matchScore: 0,
      passed: false,
      strokeAnalysis: [],
      suggestions: ['Draw the letter to begin!'],
    };
  }

  // Get template strokes scaled to canvas
  const templateStrokePaths = getScaledTemplatePoints(template, canvasWidth, canvasHeight);

  // Extract user stroke points
  const userStrokePaths = userStrokes.map(s => s.points);

  // Calculate match for each stroke
  const strokeAnalyses: StrokeAnalysis[] = [];
  let totalDeviation = 0;
  let totalPoints = 0;

  // Match user strokes to template strokes
  const matches = matchStrokes(userStrokePaths, templateStrokePaths);

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const templateIndex = match.templateIndex;
    const userStroke = match.userStroke;
    const templateStroke = templateStrokePaths[templateIndex];

    if (!templateStroke || userStroke.length === 0) {
      strokeAnalyses.push({
        strokeIndex: i,
        pathDeviation: 1,
        directionCorrect: false,
        orderCorrect: templateIndex === i,
      });
      continue;
    }

    // Calculate average distance from user points to template path
    const deviation = calculatePathDeviation(userStroke, templateStroke, canvasWidth, canvasHeight);
    totalDeviation += deviation * userStroke.length;
    totalPoints += userStroke.length;

    // Check direction
    const directionCorrect = checkStrokeDirection(userStroke, templateStroke);

    strokeAnalyses.push({
      strokeIndex: i,
      pathDeviation: deviation,
      directionCorrect,
      orderCorrect: templateIndex === i,
    });
  }

  // Calculate overall match score
  const avgDeviation = totalPoints > 0 ? totalDeviation / totalPoints : 1;
  const maxAllowedDeviation = tolerance;
  const matchScore = Math.max(0, Math.min(100, (1 - avgDeviation / maxAllowedDeviation) * 100));

  // Determine if passed (70% threshold)
  const passed = matchScore >= 70;

  // Generate suggestions
  const suggestions = generateSuggestions(strokeAnalyses, avgDeviation, tolerance, template);

  return {
    matchScore: Math.round(matchScore),
    passed,
    strokeAnalysis: strokeAnalyses,
    suggestions,
  };
}

// Match user strokes to template strokes using greedy approach
function matchStrokes(
  userStrokes: Point[][],
  templateStrokes: Point[][]
): Array<{ templateIndex: number; userStroke: Point[] }> {
  const matches: Array<{ templateIndex: number; userStroke: Point[] }> = [];
  const usedTemplates = new Set<number>();

  for (const userStroke of userStrokes) {
    let bestMatch = 0;
    let bestDistance = Infinity;

    for (let t = 0; t < templateStrokes.length; t++) {
      if (usedTemplates.has(t)) continue;

      const distance = calculateStrokeDistance(userStroke, templateStrokes[t]);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestMatch = t;
      }
    }

    matches.push({ templateIndex: bestMatch, userStroke });
    usedTemplates.add(bestMatch);
  }

  return matches;
}

// Calculate average distance between two strokes
function calculateStrokeDistance(stroke1: Point[], stroke2: Point[]): number {
  if (stroke1.length === 0 || stroke2.length === 0) return Infinity;

  let totalDistance = 0;

  // Sample points from stroke1 and find distance to closest point in stroke2
  const samples = Math.min(stroke1.length, 20);
  for (let i = 0; i < samples; i++) {
    const idx = Math.floor((i / samples) * stroke1.length);
    const point = stroke1[idx];
    const closest = findClosestPoint(point, stroke2);
    totalDistance += distance(point, closest);
  }

  return totalDistance / samples;
}

// Calculate path deviation (normalized by canvas size)
function calculatePathDeviation(
  userStroke: Point[],
  templateStroke: Point[],
  canvasWidth: number,
  canvasHeight: number
): number {
  if (userStroke.length === 0 || templateStroke.length === 0) return 1;

  const canvasSize = Math.sqrt(canvasWidth * canvasWidth + canvasHeight * canvasHeight);
  let totalDeviation = 0;

  for (const point of userStroke) {
    const closest = findClosestPoint(point, templateStroke);
    const dist = distance(point, closest);
    totalDeviation += dist / canvasSize;
  }

  return totalDeviation / userStroke.length;
}

// Check if stroke direction matches template
function checkStrokeDirection(userStroke: Point[], templateStroke: Point[]): boolean {
  if (userStroke.length < 2 || templateStroke.length < 2) return true;

  // Compare start and end positions
  const userStart = userStroke[0];
  const userEnd = userStroke[userStroke.length - 1];
  const templateStart = templateStroke[0];
  const templateEnd = templateStroke[templateStroke.length - 1];

  // Check if user drew in same general direction
  const userDirX = userEnd.x - userStart.x;
  const userDirY = userEnd.y - userStart.y;
  const templateDirX = templateEnd.x - templateStart.x;
  const templateDirY = templateEnd.y - templateStart.y;

  // Dot product to check alignment
  const dot = userDirX * templateDirX + userDirY * templateDirY;

  return dot > 0; // Positive means same general direction
}

// Find closest point in array to target point
function findClosestPoint(target: Point, points: Point[]): Point {
  let closest = points[0];
  let minDist = distance(target, closest);

  for (let i = 1; i < points.length; i++) {
    const dist = distance(target, points[i]);
    if (dist < minDist) {
      minDist = dist;
      closest = points[i];
    }
  }

  return closest;
}

// Euclidean distance between two points
function distance(p1: Point, p2: Point): number {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  return Math.sqrt(dx * dx + dy * dy);
}

// Generate helpful suggestions based on analysis
function generateSuggestions(
  analyses: StrokeAnalysis[],
  avgDeviation: number,
  tolerance: number,
  template: LetterTemplate
): string[] {
  const suggestions: string[] = [];

  // Check for missing strokes
  if (analyses.length < template.strokes.length) {
    suggestions.push(`This letter has ${template.strokes.length} strokes. Try adding more!`);
  }

  // Check for wrong direction
  const wrongDirection = analyses.filter(a => !a.directionCorrect);
  if (wrongDirection.length > 0) {
    suggestions.push('Try following the stroke direction shown in the demo.');
  }

  // Check for high deviation
  if (avgDeviation > tolerance) {
    suggestions.push('Try to trace closer to the guide letter.');
  }

  // Positive feedback
  if (suggestions.length === 0) {
    if (avgDeviation < tolerance * 0.5) {
      suggestions.push('Excellent tracing! Keep it up!');
    } else {
      suggestions.push('Good job! Try to stay a bit closer to the lines.');
    }
  }

  return suggestions;
}

// Calculate quick match score without full analysis (for real-time feedback)
export function quickMatchScore(
  userStrokes: StrokeData[],
  template: LetterTemplate,
  canvasWidth: number,
  canvasHeight: number
): number {
  if (userStrokes.length === 0) return 0;

  const templateStrokePaths = getScaledTemplatePoints(template, canvasWidth, canvasHeight);
  const userPoints = userStrokes.flatMap(s => s.points);
  const templatePoints = templateStrokePaths.flat();

  if (userPoints.length === 0 || templatePoints.length === 0) return 0;

  const canvasSize = Math.sqrt(canvasWidth * canvasWidth + canvasHeight * canvasHeight);
  let totalMatch = 0;

  // Sample user points and check proximity to template
  const samples = Math.min(userPoints.length, 50);
  for (let i = 0; i < samples; i++) {
    const idx = Math.floor((i / samples) * userPoints.length);
    const point = userPoints[idx];
    const closest = findClosestPoint(point, templatePoints);
    const dist = distance(point, closest) / canvasSize;

    // Score inversely proportional to distance
    totalMatch += Math.max(0, 1 - dist * 3);
  }

  return Math.round((totalMatch / samples) * 100);
}

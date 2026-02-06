import type { Point, StrokeData, LetterTemplate, StrokePath } from '../types';

// Render user strokes to canvas
export function renderUserStrokes(
  ctx: CanvasRenderingContext2D,
  strokes: StrokeData[],
  currentStroke: Point[] | null,
  options: {
    color?: string;
    lineWidth?: number;
    smoothing?: boolean;
  } = {}
) {
  const { color = '#ffffff', lineWidth = 4, smoothing = true } = options;

  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Render completed strokes
  for (const stroke of strokes) {
    renderStroke(ctx, stroke.points, smoothing);
  }

  // Render current stroke in progress
  if (currentStroke && currentStroke.length > 0) {
    renderStroke(ctx, currentStroke, smoothing);
  }
}

// Render a single stroke with optional smoothing
function renderStroke(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  smoothing: boolean
) {
  if (points.length === 0) return;

  if (points.length === 1) {
    // Single point - draw a dot
    ctx.beginPath();
    ctx.arc(points[0].x, points[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  if (smoothing && points.length > 2) {
    // Use quadratic bezier curves for smooth strokes
    for (let i = 1; i < points.length - 1; i++) {
      const midX = (points[i].x + points[i + 1].x) / 2;
      const midY = (points[i].y + points[i + 1].y) / 2;
      ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
    }
    // Connect to last point
    const last = points[points.length - 1];
    const secondLast = points[points.length - 2];
    ctx.quadraticCurveTo(secondLast.x, secondLast.y, last.x, last.y);
  } else {
    // Simple line segments
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
  }

  ctx.stroke();
}

// Render letter template as a ghost guide
export function renderTemplate(
  ctx: CanvasRenderingContext2D,
  template: LetterTemplate,
  canvasWidth: number,
  canvasHeight: number,
  options: {
    color?: string;
    opacity?: number;
    showStrokeNumbers?: boolean;
    scale?: number;
  } = {}
) {
  const {
    color = 'rgba(139, 92, 246, 0.4)',
    opacity = 1,
    showStrokeNumbers = false,
    scale = 1,
  } = options;

  ctx.save();
  ctx.globalAlpha = opacity;

  // Calculate scaling to fit template in canvas
  const templateScale = Math.min(
    (canvasWidth * 0.8) / template.boundingBox.width,
    (canvasHeight * 0.6) / template.boundingBox.height
  ) * scale;

  // Center the template
  const offsetX = (canvasWidth - template.boundingBox.width * templateScale) / 2;
  const offsetY = (canvasHeight - template.boundingBox.height * templateScale) / 2;

  ctx.strokeStyle = color;
  ctx.lineWidth = 6 * scale;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Render each stroke
  for (const stroke of template.strokes) {
    renderTemplateStroke(ctx, stroke, templateScale, offsetX, offsetY, template.boundingBox);
  }

  // Show stroke numbers if enabled
  if (showStrokeNumbers) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = `${14 * scale}px sans-serif`;

    for (const stroke of template.strokes) {
      if (stroke.points.length > 0) {
        const startPoint = stroke.points[0];
        const x = (startPoint.x - template.boundingBox.x) * templateScale + offsetX;
        const y = (startPoint.y - template.boundingBox.y) * templateScale + offsetY;
        ctx.fillText(stroke.order.toString(), x - 5, y - 10);
      }
    }
  }

  ctx.restore();
}

// Render a single template stroke
function renderTemplateStroke(
  ctx: CanvasRenderingContext2D,
  stroke: StrokePath,
  scale: number,
  offsetX: number,
  offsetY: number,
  boundingBox: { x: number; y: number }
) {
  if (stroke.points.length === 0) return;

  ctx.beginPath();

  const transformPoint = (x: number, y: number) => ({
    x: (x - boundingBox.x) * scale + offsetX,
    y: (y - boundingBox.y) * scale + offsetY,
  });

  const start = transformPoint(stroke.points[0].x, stroke.points[0].y);
  ctx.moveTo(start.x, start.y);

  for (let i = 1; i < stroke.points.length; i++) {
    const point = stroke.points[i];
    const transformed = transformPoint(point.x, point.y);

    if (point.controlX1 !== undefined && point.controlY1 !== undefined) {
      const cp1 = transformPoint(point.controlX1, point.controlY1);

      if (point.controlX2 !== undefined && point.controlY2 !== undefined) {
        // Cubic bezier
        const cp2 = transformPoint(point.controlX2, point.controlY2);
        ctx.bezierCurveTo(cp1.x, cp1.y, cp2.x, cp2.y, transformed.x, transformed.y);
      } else {
        // Quadratic bezier
        ctx.quadraticCurveTo(cp1.x, cp1.y, transformed.x, transformed.y);
      }
    } else {
      // Line
      ctx.lineTo(transformed.x, transformed.y);
    }
  }

  ctx.stroke();
}

// Render guide lines (baseline, midline, etc.)
export function renderGuideLines(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  options: {
    color?: string;
    showLabels?: boolean;
  } = {}
) {
  const { color = 'rgba(139, 92, 246, 0.2)', showLabels = false } = options;

  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.setLineDash([5, 5]);

  const lines = [
    { y: canvasHeight * 0.25, label: 'Top' },
    { y: canvasHeight * 0.5, label: 'Mid' },
    { y: canvasHeight * 0.75, label: 'Base' },
  ];

  for (const line of lines) {
    ctx.beginPath();
    ctx.moveTo(0, line.y);
    ctx.lineTo(canvasWidth, line.y);
    ctx.stroke();

    if (showLabels) {
      ctx.fillStyle = color;
      ctx.font = '10px sans-serif';
      ctx.fillText(line.label, 5, line.y - 3);
    }
  }

  ctx.setLineDash([]);
}

// Get template points scaled to canvas coordinates
export function getScaledTemplatePoints(
  template: LetterTemplate,
  canvasWidth: number,
  canvasHeight: number
): Point[][] {
  const templateScale = Math.min(
    (canvasWidth * 0.8) / template.boundingBox.width,
    (canvasHeight * 0.6) / template.boundingBox.height
  );

  const offsetX = (canvasWidth - template.boundingBox.width * templateScale) / 2;
  const offsetY = (canvasHeight - template.boundingBox.height * templateScale) / 2;

  return template.strokes.map(stroke => {
    // Sample points along the stroke path
    return sampleStrokePath(stroke, templateScale, offsetX, offsetY, template.boundingBox);
  });
}

// Sample points along a stroke path for comparison
function sampleStrokePath(
  stroke: StrokePath,
  scale: number,
  offsetX: number,
  offsetY: number,
  boundingBox: { x: number; y: number },
  numSamples: number = 50
): Point[] {
  const points: Point[] = [];

  const transformPoint = (x: number, y: number): Point => ({
    x: (x - boundingBox.x) * scale + offsetX,
    y: (y - boundingBox.y) * scale + offsetY,
  });

  // For simplicity, sample linearly through the defined points
  for (const point of stroke.points) {
    points.push(transformPoint(point.x, point.y));
  }

  // Interpolate to get more samples
  if (points.length > 1) {
    const interpolated: Point[] = [];
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const segmentSamples = Math.ceil(numSamples / (points.length - 1));

      for (let j = 0; j < segmentSamples; j++) {
        const t = j / segmentSamples;
        interpolated.push({
          x: p1.x + (p2.x - p1.x) * t,
          y: p1.y + (p2.y - p1.y) * t,
        });
      }
    }
    interpolated.push(points[points.length - 1]);
    return interpolated;
  }

  return points;
}

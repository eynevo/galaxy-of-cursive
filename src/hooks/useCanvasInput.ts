import { useCallback, useEffect, useRef } from 'react';
import type { Point } from '../types';

interface UseCanvasInputOptions {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  onStrokeStart: (point: Point) => void;
  onStrokeMove: (point: Point) => void;
  onStrokeEnd: () => void;
  enabled?: boolean;
}

export function useCanvasInput({
  canvasRef,
  onStrokeStart,
  onStrokeMove,
  onStrokeEnd,
  enabled = true,
}: UseCanvasInputOptions) {
  const isDrawingRef = useRef(false);

  const getCanvasPoint = useCallback(
    (clientX: number, clientY: number): Point | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;

      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;

      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY,
        t: Date.now(),
      };
    },
    [canvasRef]
  );

  const handlePointerDown = useCallback(
    (e: PointerEvent) => {
      if (!enabled) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      // Only handle primary pointer (no multi-touch)
      if (!e.isPrimary) return;

      // Capture pointer for reliable tracking
      canvas.setPointerCapture(e.pointerId);

      const point = getCanvasPoint(e.clientX, e.clientY);
      if (!point) return;

      // Add pressure if available
      if (e.pressure && e.pressure > 0) {
        point.pressure = e.pressure;
      }

      isDrawingRef.current = true;
      onStrokeStart(point);
    },
    [enabled, canvasRef, getCanvasPoint, onStrokeStart]
  );

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!enabled || !isDrawingRef.current) return;
      if (!e.isPrimary) return;

      const point = getCanvasPoint(e.clientX, e.clientY);
      if (!point) return;

      if (e.pressure && e.pressure > 0) {
        point.pressure = e.pressure;
      }

      // Handle coalesced events for smoother strokes
      const coalescedEvents = e.getCoalescedEvents?.() || [e];
      for (const coalesced of coalescedEvents) {
        const coalescedPoint = getCanvasPoint(coalesced.clientX, coalesced.clientY);
        if (coalescedPoint) {
          if (coalesced.pressure && coalesced.pressure > 0) {
            coalescedPoint.pressure = coalesced.pressure;
          }
          onStrokeMove(coalescedPoint);
        }
      }
    },
    [enabled, getCanvasPoint, onStrokeMove]
  );

  const handlePointerUp = useCallback(
    (e: PointerEvent) => {
      if (!e.isPrimary) return;

      const canvas = canvasRef.current;
      if (canvas) {
        canvas.releasePointerCapture(e.pointerId);
      }

      if (isDrawingRef.current) {
        isDrawingRef.current = false;
        onStrokeEnd();
      }
    },
    [canvasRef, onStrokeEnd]
  );

  const handlePointerCancel = useCallback(
    (e: PointerEvent) => {
      if (!e.isPrimary) return;

      const canvas = canvasRef.current;
      if (canvas) {
        canvas.releasePointerCapture(e.pointerId);
      }

      if (isDrawingRef.current) {
        isDrawingRef.current = false;
        onStrokeEnd();
      }
    },
    [canvasRef, onStrokeEnd]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointercancel', handlePointerCancel);
    canvas.addEventListener('pointerleave', handlePointerUp);

    return () => {
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointercancel', handlePointerCancel);
      canvas.removeEventListener('pointerleave', handlePointerUp);
    };
  }, [canvasRef, handlePointerDown, handlePointerMove, handlePointerUp, handlePointerCancel]);

  return { isDrawing: isDrawingRef.current };
}

import { useCallback } from 'react';
import { useSettingsStore } from '../stores/settingsStore';

export type HapticPattern = 'light' | 'medium' | 'heavy' | 'success' | 'error' | 'selection';

// Vibration patterns (in milliseconds)
const patterns: Record<HapticPattern, number | number[]> = {
  light: 10,
  medium: 25,
  heavy: 50,
  success: [10, 50, 30], // Short-pause-long
  error: [50, 50, 50], // Three equal pulses
  selection: 15,
};

interface UseHapticsResult {
  vibrate: (pattern: HapticPattern) => void;
  isSupported: boolean;
  isEnabled: boolean;
}

export function useHaptics(): UseHapticsResult {
  const settings = useSettingsStore(state => state.settings);
  const isEnabled = settings?.hapticEnabled ?? true;
  const isSupported = typeof navigator !== 'undefined' && 'vibrate' in navigator;

  const vibrate = useCallback(
    (pattern: HapticPattern) => {
      if (!isEnabled || !isSupported) return;

      try {
        const vibrationPattern = patterns[pattern];
        navigator.vibrate(vibrationPattern);
      } catch (error) {
        // Vibration not supported or blocked
        console.warn('Haptic feedback failed:', error);
      }
    },
    [isEnabled, isSupported]
  );

  return { vibrate, isSupported, isEnabled };
}

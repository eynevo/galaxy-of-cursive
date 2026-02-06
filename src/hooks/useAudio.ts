import { useCallback, useEffect, useRef } from 'react';
import { useSettingsStore } from '../stores/settingsStore';

export type SoundEffect = 'correct' | 'incorrect' | 'star' | 'unlock' | 'tap' | 'complete' | 'streak';

// Audio context singleton
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

// Play a tone with ADSR envelope
function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume: number = 0.3
): void {
  const ctx = getAudioContext();

  // Resume context if suspended (iOS requirement)
  if (ctx.state === 'suspended') {
    ctx.resume();
  }

  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

  // ADSR envelope
  gainNode.gain.setValueAtTime(0, ctx.currentTime);
  gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.02); // Attack
  gainNode.gain.linearRampToValueAtTime(volume * 0.7, ctx.currentTime + duration * 0.7); // Sustain
  gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + duration); // Release

  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + duration);
}

// Sound effect presets
const sounds: Record<SoundEffect, () => void> = {
  // Happy ascending arpeggio (C5-E5-G5)
  correct: () => {
    playTone(523.25, 0.1, 'sine', 0.25);
    setTimeout(() => playTone(659.25, 0.1, 'sine', 0.25), 80);
    setTimeout(() => playTone(783.99, 0.15, 'sine', 0.3), 160);
  },

  // Gentle low tone (A3)
  incorrect: () => {
    playTone(220, 0.3, 'sine', 0.2);
  },

  // Sparkly high tones (C6-E6-G6)
  star: () => {
    playTone(1046.5, 0.08, 'sine', 0.15);
    setTimeout(() => playTone(1318.5, 0.08, 'sine', 0.15), 60);
    setTimeout(() => playTone(1568, 0.12, 'sine', 0.2), 120);
  },

  // Achievement chord arpeggio
  unlock: () => {
    playTone(523.25, 0.15, 'sine', 0.25);
    setTimeout(() => playTone(659.25, 0.15, 'sine', 0.25), 100);
    setTimeout(() => playTone(783.99, 0.15, 'sine', 0.25), 200);
    setTimeout(() => playTone(1046.5, 0.25, 'sine', 0.3), 300);
  },

  // Short tap feedback
  tap: () => {
    playTone(800, 0.05, 'sine', 0.1);
  },

  // Completion fanfare
  complete: () => {
    playTone(523.25, 0.1, 'sine', 0.2);
    setTimeout(() => playTone(659.25, 0.1, 'sine', 0.2), 100);
    setTimeout(() => playTone(783.99, 0.1, 'sine', 0.2), 200);
    setTimeout(() => playTone(1046.5, 0.2, 'sine', 0.25), 300);
    setTimeout(() => playTone(1318.5, 0.3, 'sine', 0.3), 400);
  },

  // Streak celebration
  streak: () => {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        playTone(400 + i * 100, 0.1, 'sine', 0.2);
      }, i * 80);
    }
  },
};

interface UseAudioResult {
  play: (sound: SoundEffect) => void;
  isEnabled: boolean;
}

export function useAudio(): UseAudioResult {
  const settings = useSettingsStore(state => state.settings);
  const isEnabled = settings?.soundEnabled ?? true;
  const pendingUnlock = useRef(false);

  // Unlock audio context on first user interaction (iOS requirement)
  useEffect(() => {
    const unlockAudio = () => {
      if (pendingUnlock.current) return;
      pendingUnlock.current = true;

      const ctx = getAudioContext();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      document.removeEventListener('touchstart', unlockAudio);
      document.removeEventListener('click', unlockAudio);
    };

    document.addEventListener('touchstart', unlockAudio, { once: true });
    document.addEventListener('click', unlockAudio, { once: true });

    return () => {
      document.removeEventListener('touchstart', unlockAudio);
      document.removeEventListener('click', unlockAudio);
    };
  }, []);

  const play = useCallback(
    (sound: SoundEffect) => {
      if (!isEnabled) return;
      try {
        sounds[sound]();
      } catch (error) {
        console.warn('Audio playback failed:', error);
      }
    },
    [isEnabled]
  );

  return { play, isEnabled };
}

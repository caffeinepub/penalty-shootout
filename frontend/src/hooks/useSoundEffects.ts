import { useCallback } from 'react';
import {
  playKick,
  playCheer,
  playGroan,
  playDive,
  playCelebration,
  startCrowdAmbient,
  stopCrowdAmbient,
} from '../utils/soundEffects';

export function useSoundEffects() {
  return {
    playKick: useCallback(() => playKick(), []),
    playCheer: useCallback(() => playCheer(), []),
    playGroan: useCallback(() => playGroan(), []),
    playDive: useCallback(() => playDive(), []),
    playCelebration: useCallback(() => playCelebration(), []),
    startCrowdAmbient: useCallback(() => startCrowdAmbient(), []),
    stopCrowdAmbient: useCallback(() => stopCrowdAmbient(), []),
  };
}

export interface DifficultyParams {
  goalkeeperSaveChance: number; // 0-1
  aiReactionMs: number;         // ms before AI shoots
  aiAccuracy: number;           // 0-1
  aiShotVariety: number;        // 0-1
}

const MAX_LEVELS = 594903593;

export function getDifficulty(level: number): DifficultyParams {
  // Clamp level
  const l = Math.max(1, Math.min(level, MAX_LEVELS));

  // Logarithmic scaling so early levels feel fair, later levels are brutal
  const progress = Math.log(l) / Math.log(MAX_LEVELS); // 0 to 1

  // Goalkeeper save chance: starts at 20%, maxes at 85%
  const goalkeeperSaveChance = 0.20 + progress * 0.65;

  // AI reaction time: starts at 1800ms, drops to 200ms
  const aiReactionMs = Math.max(200, 1800 - progress * 1600);

  // AI accuracy: starts at 50%, maxes at 95%
  const aiAccuracy = 0.50 + progress * 0.45;

  // AI shot variety: starts low, increases
  const aiShotVariety = 0.3 + progress * 0.7;

  return {
    goalkeeperSaveChance,
    aiReactionMs,
    aiAccuracy,
    aiShotVariety,
  };
}

export function getLevelLabel(level: number): string {
  if (level <= 5) return 'ROOKIE';
  if (level <= 15) return 'AMATEUR';
  if (level <= 30) return 'SEMI-PRO';
  if (level <= 50) return 'PROFESSIONAL';
  if (level <= 100) return 'ELITE';
  if (level <= 250) return 'WORLD CLASS';
  if (level <= 500) return 'LEGENDARY';
  return 'GODLIKE';
}

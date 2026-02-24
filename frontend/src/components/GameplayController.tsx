import { useState, useEffect, useCallback, useRef } from 'react';
import GameScene from './GameScene';
import ShootingMechanic from './ShootingMechanic';
import GoalkeeperControls from './GoalkeeperControls';
import LevelDisplay from './LevelDisplay';
import LevelComplete from './LevelComplete';
import { getDifficulty } from '../utils/difficultyScaling';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { Home } from 'lucide-react';

interface GameplayControllerProps {
  striker: 'messi' | 'ronaldo';
  goalkeeper: 'courtois' | 'neuer';
  onGameOver: (highestLevel: number, totalGoals: number) => void;
  onMenu: () => void;
}

export type GamePhase =
  | 'idle'
  | 'player-shooting'
  | 'ball-flying'
  | 'goal-scored'
  | 'shot-saved'
  | 'shot-missed'
  | 'opponent-shooting'
  | 'opponent-ball-flying'
  | 'opponent-goal'
  | 'opponent-saved'
  | 'level-complete'
  | 'game-over';

export interface ShotResult {
  direction: 'left' | 'center' | 'right';
  height: 'low' | 'mid' | 'high';
  power: number;
  scored: boolean;
}

const ROUNDS_PER_LEVEL = 10; // 5 player shots + 5 opponent shots

export default function GameplayController({
  striker,
  goalkeeper,
  onGameOver,
  onMenu,
}: GameplayControllerProps) {
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(1); // 1-10
  const [playerGoals, setPlayerGoals] = useState(0);
  const [opponentGoals, setOpponentGoals] = useState(0);
  const [totalGoals, setTotalGoals] = useState(0);
  const [highestLevel, setHighestLevel] = useState(1);
  const [phase, setPhase] = useState<GamePhase>('idle');
  const [lastShot, setLastShot] = useState<ShotResult | null>(null);
  const [goalkeeperDiveDir, setGoalkeeperDiveDir] = useState<'left' | 'center' | 'right' | null>(null);
  const [opponentShotDir, setOpponentShotDir] = useState<'left' | 'center' | 'right' | null>(null);
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const phaseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sounds = useSoundEffects();

  const difficulty = getDifficulty(level);

  // Determine if current round is player shooting (odd rounds: 1,3,5,7,9) or opponent (even: 2,4,6,8,10)
  const isPlayerShooting = round % 2 === 1;

  const clearTimer = () => {
    if (phaseTimerRef.current) {
      clearTimeout(phaseTimerRef.current);
      phaseTimerRef.current = null;
    }
  };

  const advanceRound = useCallback(() => {
    clearTimer();
    const nextRound = round + 1;
    if (nextRound > ROUNDS_PER_LEVEL) {
      // Level complete
      setPhase('level-complete');
      setShowLevelComplete(true);
      sounds.playCelebration();
    } else {
      setRound(nextRound);
      setPhase('idle');
      setLastShot(null);
      setGoalkeeperDiveDir(null);
      setOpponentShotDir(null);
      setStatusMessage('');
    }
  }, [round, sounds]);

  // Start the round after idle
  useEffect(() => {
    if (phase === 'idle') {
      clearTimer();
      phaseTimerRef.current = setTimeout(() => {
        if (isPlayerShooting) {
          setPhase('player-shooting');
          setStatusMessage('HOLD TO AIM — RELEASE TO SHOOT!');
        } else {
          setPhase('opponent-shooting');
          setStatusMessage('OPPONENT IS SHOOTING — CHOOSE YOUR DIVE!');
        }
      }, 800);
    }
    return clearTimer;
  }, [phase, isPlayerShooting]);

  // Handle opponent shooting AI
  useEffect(() => {
    if (phase === 'opponent-shooting') {
      // AI shoots after a delay based on difficulty
      const delay = Math.max(500, 2000 - difficulty.aiReactionMs);
      clearTimer();
      phaseTimerRef.current = setTimeout(() => {
        const dirs: Array<'left' | 'center' | 'right'> = ['left', 'center', 'right'];
        const heights: Array<'low' | 'mid' | 'high'> = ['low', 'mid', 'high'];
        const dir = dirs[Math.floor(Math.random() * 3)];
        const height = heights[Math.floor(Math.random() * 3)];
        setOpponentShotDir(dir);
        setPhase('opponent-ball-flying');
        sounds.playKick();
      }, delay);
    }
    return clearTimer;
  }, [phase, difficulty.aiReactionMs, sounds]);

  // Handle player shot
  const handlePlayerShot = useCallback((shot: ShotResult) => {
    setLastShot(shot);
    setPhase('ball-flying');
    sounds.playKick();

    clearTimer();
    phaseTimerRef.current = setTimeout(() => {
      // AI goalkeeper tries to save based on difficulty
      const saveChance = difficulty.goalkeeperSaveChance;
      const dirs: Array<'left' | 'center' | 'right'> = ['left', 'center', 'right'];
      const gkDir = dirs[Math.floor(Math.random() * 3)];
      setGoalkeeperDiveDir(gkDir);
      sounds.playDive();

      const saved = Math.random() < saveChance && gkDir === shot.direction;
      const missed = shot.power < 0.2;

      if (missed) {
        setPhase('shot-missed');
        setStatusMessage('MISSED!');
        sounds.playGroan();
      } else if (saved) {
        setPhase('shot-saved');
        setStatusMessage('SAVED!');
        sounds.playGroan();
      } else {
        setPhase('goal-scored');
        setPlayerGoals(g => g + 1);
        setTotalGoals(t => t + 1);
        setStatusMessage('GOAL! ⚽');
        sounds.playCheer();
      }

      phaseTimerRef.current = setTimeout(advanceRound, 2000);
    }, 1200);
  }, [difficulty.goalkeeperSaveChance, sounds, advanceRound]);

  // Handle goalkeeper save attempt
  const handleGoalkeeperDive = useCallback((dir: 'left' | 'center' | 'right') => {
    if (phase !== 'opponent-ball-flying') return;
    setGoalkeeperDiveDir(dir);
    sounds.playDive();

    clearTimer();
    phaseTimerRef.current = setTimeout(() => {
      if (!opponentShotDir) return;
      const saved = dir === opponentShotDir;
      if (saved) {
        setPhase('opponent-saved');
        setStatusMessage('GREAT SAVE! 🧤');
        sounds.playCheer();
      } else {
        setPhase('opponent-goal');
        setOpponentGoals(g => g + 1);
        setStatusMessage('OPPONENT SCORED!');
        sounds.playGroan();
      }
      phaseTimerRef.current = setTimeout(advanceRound, 2000);
    }, 800);
  }, [phase, opponentShotDir, sounds, advanceRound]);

  // Auto-save if player doesn't dive in time
  useEffect(() => {
    if (phase === 'opponent-ball-flying') {
      clearTimer();
      phaseTimerRef.current = setTimeout(() => {
        // Auto-miss (no dive)
        setGoalkeeperDiveDir(null);
        setPhase('opponent-goal');
        setOpponentGoals(g => g + 1);
        setStatusMessage('OPPONENT SCORED!');
        sounds.playGroan();
        phaseTimerRef.current = setTimeout(advanceRound, 2000);
      }, 3000);
    }
    return clearTimer;
  }, [phase, sounds, advanceRound]);

  const handleNextLevel = () => {
    const nextLevel = level + 1;
    setLevel(nextLevel);
    setHighestLevel(prev => Math.max(prev, nextLevel));
    setRound(1);
    setPlayerGoals(0);
    setOpponentGoals(0);
    setPhase('idle');
    setLastShot(null);
    setGoalkeeperDiveDir(null);
    setOpponentShotDir(null);
    setShowLevelComplete(false);
    setStatusMessage('');
  };

  const handleGameOver = () => {
    onGameOver(highestLevel, totalGoals);
  };

  useEffect(() => {
    sounds.startCrowdAmbient();
    return () => sounds.stopCrowdAmbient();
  }, []);

  return (
    <div className="relative w-full h-screen bg-stadium-dark overflow-hidden">
      {/* 3D Game Scene */}
      <GameScene
        striker={striker}
        goalkeeper={goalkeeper}
        phase={phase}
        lastShot={lastShot}
        goalkeeperDiveDir={goalkeeperDiveDir}
        opponentShotDir={opponentShotDir}
      />

      {/* HUD Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top HUD */}
        <div className="flex items-start justify-between px-4 pt-4">
          <button
            onClick={onMenu}
            className="pointer-events-auto flex items-center gap-2 bg-black/50 hover:bg-black/70 text-white text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-sm transition-colors"
          >
            <Home className="w-3 h-3" />
            MENU
          </button>

          <LevelDisplay level={level} round={round} totalRounds={ROUNDS_PER_LEVEL} />

          {/* Score */}
          <div className="bg-black/60 rounded-sm px-4 py-2 text-center">
            <div className="text-white font-black text-2xl tracking-wider">
              {playerGoals} — {opponentGoals}
            </div>
            <div className="text-stadium-muted text-xs uppercase tracking-widest">SCORE</div>
          </div>
        </div>

        {/* Status message */}
        {statusMessage && (
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className={`
              text-4xl md:text-6xl font-black uppercase tracking-widest text-center
              drop-shadow-2xl animate-bounce-once
              ${phase === 'goal-scored' ? 'text-pitch-green' : ''}
              ${phase === 'shot-saved' || phase === 'opponent-saved' ? 'text-stadium-gold' : ''}
              ${phase === 'shot-missed' || phase === 'opponent-goal' ? 'text-red-400' : ''}
              ${!['goal-scored', 'shot-saved', 'opponent-saved', 'shot-missed', 'opponent-goal'].includes(phase) ? 'text-white' : ''}
            `}>
              {statusMessage}
            </div>
          </div>
        )}
      </div>

      {/* Shooting mechanic (player shooting phase) */}
      {(phase === 'player-shooting') && (
        <ShootingMechanic onShoot={handlePlayerShot} />
      )}

      {/* Goalkeeper controls (opponent shooting phase) */}
      {(phase === 'opponent-ball-flying' || phase === 'opponent-shooting') && (
        <GoalkeeperControls
          onDive={handleGoalkeeperDive}
          disabled={phase !== 'opponent-ball-flying'}
          opponentShotDir={phase === 'opponent-ball-flying' ? opponentShotDir : null}
        />
      )}

      {/* Level complete overlay */}
      {showLevelComplete && (
        <LevelComplete
          level={level}
          playerGoals={playerGoals}
          opponentGoals={opponentGoals}
          onNextLevel={handleNextLevel}
          onQuit={handleGameOver}
        />
      )}
    </div>
  );
}

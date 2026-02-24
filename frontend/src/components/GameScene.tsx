import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { GamePhase, ShotResult } from './GameplayController';
import PitchEnvironment from './PitchEnvironment';
import PlayerBody from './PlayerBody';
import StadiumCrowd from './StadiumCrowd';
import FootballBall from './FootballBall';

interface GameSceneProps {
  striker: 'messi' | 'ronaldo';
  goalkeeper: 'courtois' | 'neuer';
  phase: GamePhase;
  lastShot: ShotResult | null;
  goalkeeperDiveDir: 'left' | 'center' | 'right' | null;
  opponentShotDir: 'left' | 'center' | 'right' | null;
}

export default function GameScene({
  striker,
  goalkeeper,
  phase,
  lastShot,
  goalkeeperDiveDir,
  opponentShotDir,
}: GameSceneProps) {
  return (
    <div className="absolute inset-0">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 2.5, 9]} fov={55} />
        <SceneContent
          striker={striker}
          goalkeeper={goalkeeper}
          phase={phase}
          lastShot={lastShot}
          goalkeeperDiveDir={goalkeeperDiveDir}
          opponentShotDir={opponentShotDir}
        />
      </Canvas>
    </div>
  );
}

function SceneContent({
  striker,
  goalkeeper,
  phase,
  lastShot,
  goalkeeperDiveDir,
  opponentShotDir,
}: GameSceneProps) {
  const isPlayerShooting = ['player-shooting', 'ball-flying', 'goal-scored', 'shot-saved', 'shot-missed'].includes(phase);
  const isOpponentShooting = ['opponent-shooting', 'opponent-ball-flying', 'opponent-goal', 'opponent-saved'].includes(phase);

  // Determine goalkeeper dive direction
  const gkDive = goalkeeperDiveDir;
  const shotDir = isPlayerShooting ? lastShot?.direction : opponentShotDir;

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} color="#b8d4ff" />
      <directionalLight
        position={[-8, 12, 5]}
        intensity={1.8}
        color="#fff8e0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />
      <directionalLight position={[8, 12, 5]} intensity={1.2} color="#fff8e0" />
      <pointLight position={[0, 8, -8]} intensity={0.8} color="#4488ff" />
      <pointLight position={[-6, 6, 2]} intensity={0.5} color="#ffeeaa" />
      <pointLight position={[6, 6, 2]} intensity={0.5} color="#ffeeaa" />

      {/* Fog for atmosphere */}
      <fog attach="fog" args={['#0a1628', 25, 60]} />

      {/* Stadium crowd background */}
      <StadiumCrowd />

      {/* Pitch and goal */}
      <PitchEnvironment />

      {/* Football */}
      <FootballBall
        phase={phase}
        lastShot={lastShot}
        opponentShotDir={opponentShotDir}
      />

      {/* Striker (player's character) */}
      <PlayerBody
        type="striker"
        player={striker}
        position={[0, 0, 5.5]}
        phase={phase}
        isPlayerShooting={isPlayerShooting}
      />

      {/* Goalkeeper */}
      <PlayerBody
        type="goalkeeper"
        player={goalkeeper}
        position={[0, 0, -3.5]}
        phase={phase}
        diveDirection={gkDive}
        isOpponentShooting={isOpponentShooting}
      />
    </>
  );
}

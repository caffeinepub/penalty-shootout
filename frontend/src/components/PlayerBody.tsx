import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { GamePhase } from './GameplayController';

interface PlayerBodyProps {
  type: 'striker' | 'goalkeeper';
  player: string;
  position: [number, number, number];
  phase: GamePhase;
  isPlayerShooting?: boolean;
  isOpponentShooting?: boolean;
  diveDirection?: 'left' | 'center' | 'right' | null;
}

const PLAYER_COLORS: Record<string, { kit: string; shorts: string; socks: string; skin: string; hair: string }> = {
  messi: { kit: '#75aadb', shorts: '#1a3a6b', socks: '#75aadb', skin: '#f5c5a3', hair: '#2c1a0e' },
  ronaldo: { kit: '#cc0000', shorts: '#006600', socks: '#cc0000', skin: '#d4a574', hair: '#1a1a1a' },
  courtois: { kit: '#f5a623', shorts: '#1a1a1a', socks: '#f5a623', skin: '#f0d0b0', hair: '#8b6914' },
  neuer: { kit: '#cc2200', shorts: '#1a1a1a', socks: '#cc2200', skin: '#f0d0b0', hair: '#1a1a1a' },
};

const PLAYER_NAMES: Record<string, string> = {
  messi: 'MESSI',
  ronaldo: 'RONALDO',
  courtois: 'COURTOIS',
  neuer: 'NEUER',
};

export default function PlayerBody({
  type,
  player,
  position,
  phase,
  isPlayerShooting,
  isOpponentShooting,
  diveDirection,
}: PlayerBodyProps) {
  const groupRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const legRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);

  const colors = PLAYER_COLORS[player] || PLAYER_COLORS.messi;
  const name = PLAYER_NAMES[player] || player.toUpperCase();

  // Animation state
  const animTime = useRef(0);
  const diveProgress = useRef(0);
  const kickProgress = useRef(0);
  const isKicking = useRef(false);
  const isDiving = useRef(false);
  const diveDir = useRef<'left' | 'center' | 'right' | null>(null);

  useEffect(() => {
    if (type === 'striker' && (phase === 'ball-flying' || phase === 'opponent-ball-flying')) {
      isKicking.current = true;
      kickProgress.current = 0;
    }
  }, [phase, type]);

  useEffect(() => {
    if (type === 'goalkeeper' && diveDirection) {
      isDiving.current = true;
      diveProgress.current = 0;
      diveDir.current = diveDirection;
    }
  }, [diveDirection, type]);

  useFrame((_, delta) => {
    if (!groupRef.current || !bodyRef.current) return;
    animTime.current += delta;

    // Idle sway
    bodyRef.current.rotation.z = Math.sin(animTime.current * 1.5) * 0.02;

    if (type === 'striker') {
      // Kick animation
      if (isKicking.current) {
        kickProgress.current = Math.min(kickProgress.current + delta * 4, 1);
        const t = kickProgress.current;
        const kickAngle = t < 0.5 ? t * 2 * -0.8 : (1 - t) * 2 * -0.8;
        if (legRef.current) {
          legRef.current.rotation.x = kickAngle;
        }
        if (armRef.current) {
          armRef.current.rotation.z = kickAngle * 0.5;
        }
        if (kickProgress.current >= 1) {
          isKicking.current = false;
          if (legRef.current) legRef.current.rotation.x = 0;
          if (armRef.current) armRef.current.rotation.z = 0;
        }
      }
    }

    if (type === 'goalkeeper') {
      // Dive animation
      if (isDiving.current) {
        diveProgress.current = Math.min(diveProgress.current + delta * 3, 1);
        const t = diveProgress.current;
        const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

        if (diveDir.current === 'left') {
          groupRef.current.position.x = position[0] - eased * 2.5;
          groupRef.current.rotation.z = eased * 0.6;
          groupRef.current.position.y = Math.sin(eased * Math.PI) * 0.8;
        } else if (diveDir.current === 'right') {
          groupRef.current.position.x = position[0] + eased * 2.5;
          groupRef.current.rotation.z = -eased * 0.6;
          groupRef.current.position.y = Math.sin(eased * Math.PI) * 0.8;
        } else {
          // Center - jump up
          groupRef.current.position.y = Math.sin(eased * Math.PI) * 1.2;
        }

        if (diveProgress.current >= 1) {
          isDiving.current = false;
        }
      } else {
        // Reset position gradually
        groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, position[0], 0.05);
        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, 0, 0.05);
        groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.05);
      }

      // Goalkeeper ready stance sway
      if (!isDiving.current) {
        groupRef.current.position.x = THREE.MathUtils.lerp(
          groupRef.current.position.x,
          position[0] + Math.sin(animTime.current * 1.2) * 0.3,
          0.05
        );
      }
    }
  });

  const isGK = type === 'goalkeeper';
  const scale = isGK ? 1.0 : 1.05;

  return (
    <group ref={groupRef} position={position} scale={[scale, scale, scale]}>
      {/* Player name label */}
      <Html position={[0, 3.2, 0]} center distanceFactor={8}>
        <div
          className="px-3 py-1 rounded-sm font-black text-white text-sm tracking-widest uppercase whitespace-nowrap select-none pointer-events-none"
          style={{
            background: 'rgba(0,0,0,0.75)',
            border: `2px solid ${isGK ? '#f5a623' : '#4ade80'}`,
            textShadow: '0 0 8px rgba(255,255,255,0.5)',
            fontSize: '13px',
          }}
        >
          {name}
        </div>
      </Html>

      <group ref={bodyRef}>
        {/* Head */}
        <mesh position={[0, 2.55, 0]} castShadow>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshStandardMaterial color={colors.skin} roughness={0.8} />
        </mesh>

        {/* Hair */}
        <mesh position={[0, 2.72, 0]} castShadow>
          <sphereGeometry args={[0.23, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color={colors.hair} roughness={0.9} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 2.28, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.09, 0.2, 8]} />
          <meshStandardMaterial color={colors.skin} roughness={0.8} />
        </mesh>

        {/* Torso (kit) */}
        <mesh position={[0, 1.7, 0]} castShadow>
          <boxGeometry args={[0.55, 0.75, 0.28]} />
          <meshStandardMaterial color={colors.kit} roughness={0.7} />
        </mesh>

        {/* Kit number */}
        <mesh position={[0, 1.75, 0.145]}>
          <planeGeometry args={[0.2, 0.2]} />
          <meshStandardMaterial color="white" transparent opacity={0.9} />
        </mesh>

        {/* Left arm */}
        <group ref={armRef} position={[-0.35, 1.85, 0]}>
          <mesh position={[0, -0.2, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.065, 0.5, 8]} />
            <meshStandardMaterial color={colors.kit} roughness={0.7} />
          </mesh>
          {/* Left hand */}
          <mesh position={[0, -0.48, 0]} castShadow>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color={colors.skin} roughness={0.8} />
          </mesh>
        </group>

        {/* Right arm */}
        <group position={[0.35, 1.85, 0]}>
          <mesh position={[0, -0.2, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.065, 0.5, 8]} />
            <meshStandardMaterial color={colors.kit} roughness={0.7} />
          </mesh>
          {/* Right hand */}
          <mesh position={[0, -0.48, 0]} castShadow>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color={colors.skin} roughness={0.8} />
          </mesh>
        </group>

        {/* Shorts */}
        <mesh position={[0, 1.2, 0]} castShadow>
          <boxGeometry args={[0.52, 0.35, 0.26]} />
          <meshStandardMaterial color={colors.shorts} roughness={0.7} />
        </mesh>

        {/* Left leg */}
        <group ref={legRef} position={[-0.15, 1.0, 0]}>
          {/* Upper leg */}
          <mesh position={[0, -0.22, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.09, 0.44, 8]} />
            <meshStandardMaterial color={colors.socks} roughness={0.7} />
          </mesh>
          {/* Lower leg */}
          <mesh position={[0, -0.55, 0]} castShadow>
            <cylinderGeometry args={[0.085, 0.075, 0.4, 8]} />
            <meshStandardMaterial color={colors.socks} roughness={0.7} />
          </mesh>
          {/* Boot */}
          <mesh position={[0, -0.8, 0.06]} castShadow>
            <boxGeometry args={[0.14, 0.1, 0.28]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.5} metalness={0.1} />
          </mesh>
        </group>

        {/* Right leg */}
        <group position={[0.15, 1.0, 0]}>
          {/* Upper leg */}
          <mesh position={[0, -0.22, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.09, 0.44, 8]} />
            <meshStandardMaterial color={colors.socks} roughness={0.7} />
          </mesh>
          {/* Lower leg */}
          <mesh position={[0, -0.55, 0]} castShadow>
            <cylinderGeometry args={[0.085, 0.075, 0.4, 8]} />
            <meshStandardMaterial color={colors.socks} roughness={0.7} />
          </mesh>
          {/* Boot */}
          <mesh position={[0, -0.8, 0.06]} castShadow>
            <boxGeometry args={[0.14, 0.1, 0.28]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.5} metalness={0.1} />
          </mesh>
        </group>

        {/* Goalkeeper gloves */}
        {isGK && (
          <>
            <mesh position={[-0.35, 1.37, 0]} castShadow>
              <sphereGeometry args={[0.09, 8, 8]} />
              <meshStandardMaterial color="#ff8800" roughness={0.6} />
            </mesh>
            <mesh position={[0.35, 1.37, 0]} castShadow>
              <sphereGeometry args={[0.09, 8, 8]} />
              <meshStandardMaterial color="#ff8800" roughness={0.6} />
            </mesh>
          </>
        )}
      </group>
    </group>
  );
}

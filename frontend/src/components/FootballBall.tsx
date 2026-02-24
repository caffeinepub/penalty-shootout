import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GamePhase, ShotResult } from './GameplayController';

interface FootballBallProps {
  phase: GamePhase;
  lastShot: ShotResult | null;
  opponentShotDir: 'left' | 'center' | 'right' | null;
}

export default function FootballBall({ phase, lastShot, opponentShotDir }: FootballBallProps) {
  const ballRef = useRef<THREE.Mesh>(null);
  const startPos = useRef(new THREE.Vector3(0, 0.2, 5));
  const targetPos = useRef(new THREE.Vector3(0, 1.2, -4.5));
  const progress = useRef(0);
  const isFlying = useRef(false);
  const currentPos = useRef(new THREE.Vector3(0, 0.2, 5));
  const spinSpeed = useRef(0);

  const dirToX = (dir: 'left' | 'center' | 'right') => {
    if (dir === 'left') return -2.5;
    if (dir === 'right') return 2.5;
    return 0;
  };

  const heightToY = (h: 'low' | 'mid' | 'high') => {
    if (h === 'low') return 0.5;
    if (h === 'mid') return 1.2;
    return 2.0;
  };

  useEffect(() => {
    if (phase === 'ball-flying' && lastShot) {
      const tx = dirToX(lastShot.direction);
      const ty = heightToY(lastShot.height);
      startPos.current.set(0, 0.2, 5);
      targetPos.current.set(tx, ty, -4.5);
      progress.current = 0;
      isFlying.current = true;
      spinSpeed.current = lastShot.power * 15;
    } else if (phase === 'opponent-ball-flying' && opponentShotDir) {
      const tx = dirToX(opponentShotDir);
      const ty = Math.random() > 0.5 ? 1.2 : 0.6;
      // Opponent shoots from goal toward player
      startPos.current.set(tx * 0.3, 0.2, -3.5);
      targetPos.current.set(tx * 0.5, ty, 5);
      progress.current = 0;
      isFlying.current = true;
      spinSpeed.current = 12;
    } else if (!['ball-flying', 'opponent-ball-flying'].includes(phase)) {
      isFlying.current = false;
      progress.current = 0;
      if (ballRef.current) {
        ballRef.current.position.set(0, 0.2, 5);
      }
      currentPos.current.set(0, 0.2, 5);
    }
  }, [phase, lastShot, opponentShotDir]);

  useFrame((_, delta) => {
    if (!ballRef.current) return;

    if (isFlying.current) {
      progress.current = Math.min(progress.current + delta * 1.8, 1);
      const t = progress.current;
      const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

      // Parabolic arc
      const x = THREE.MathUtils.lerp(startPos.current.x, targetPos.current.x, eased);
      const z = THREE.MathUtils.lerp(startPos.current.z, targetPos.current.z, eased);
      const baseY = THREE.MathUtils.lerp(startPos.current.y, targetPos.current.y, eased);
      const arcY = Math.sin(t * Math.PI) * 1.5;
      const y = baseY + arcY;

      ballRef.current.position.set(x, y, z);
      ballRef.current.rotation.x += delta * spinSpeed.current;
      ballRef.current.rotation.z += delta * spinSpeed.current * 0.5;
    } else {
      // Idle bounce
      const bounce = Math.abs(Math.sin(Date.now() * 0.002)) * 0.05;
      ballRef.current.position.set(0, 0.2 + bounce, 5);
      ballRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh ref={ballRef} position={[0, 0.2, 5]} castShadow>
      <sphereGeometry args={[0.22, 16, 16]} />
      <meshStandardMaterial color="white" roughness={0.6} metalness={0.05} />
      {/* Pentagon patches */}
      <mesh>
        <sphereGeometry args={[0.225, 8, 8]} />
        <meshStandardMaterial color="#111111" wireframe transparent opacity={0.3} />
      </mesh>
    </mesh>
  );
}

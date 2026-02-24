import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { JSX } from 'react';

export default function StadiumCrowd() {
  const crowdRef = useRef<THREE.Mesh>(null);

  // Animated crowd wave
  useFrame((state) => {
    if (crowdRef.current) {
      const mat = crowdRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  return (
    <group>
      {/* Main crowd backdrop - curved behind goal */}
      <mesh ref={crowdRef} position={[0, 4, -18]} rotation={[0.15, 0, 0]}>
        <planeGeometry args={[40, 14]} />
        <meshStandardMaterial
          color="#1a2a4a"
          emissive="#2244aa"
          emissiveIntensity={0.3}
          roughness={1}
        />
      </mesh>

      {/* Crowd texture overlay */}
      <mesh position={[0, 4, -17.9]} rotation={[0.15, 0, 0]}>
        <planeGeometry args={[40, 14]} />
        <meshStandardMaterial
          color="#334466"
          transparent
          opacity={0.6}
          roughness={1}
        />
      </mesh>

      {/* Left stand */}
      <mesh position={[-18, 5, -5]} rotation={[0, Math.PI / 2.5, 0]}>
        <planeGeometry args={[20, 12]} />
        <meshStandardMaterial color="#1a2a4a" emissive="#223366" emissiveIntensity={0.25} roughness={1} />
      </mesh>

      {/* Right stand */}
      <mesh position={[18, 5, -5]} rotation={[0, -Math.PI / 2.5, 0]}>
        <planeGeometry args={[20, 12]} />
        <meshStandardMaterial color="#1a2a4a" emissive="#223366" emissiveIntensity={0.25} roughness={1} />
      </mesh>

      {/* Floodlight towers */}
      <FloodlightTower position={[-14, 0, -12]} />
      <FloodlightTower position={[14, 0, -12]} />
      <FloodlightTower position={[-14, 0, 8]} />
      <FloodlightTower position={[14, 0, 8]} />

      {/* Sky */}
      <mesh position={[0, 10, -25]}>
        <planeGeometry args={[80, 30]} />
        <meshStandardMaterial color="#050d1a" roughness={1} />
      </mesh>

      {/* Crowd dots (simplified fans) */}
      <CrowdDots />
    </group>
  );
}

function FloodlightTower({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Tower pole */}
      <mesh position={[0, 6, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 12, 6]} />
        <meshStandardMaterial color="#888888" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Light head */}
      <mesh position={[0, 12.5, 0]}>
        <boxGeometry args={[1.5, 0.4, 0.8]} />
        <meshStandardMaterial color="#cccccc" metalness={0.7} roughness={0.3} emissive="#ffffaa" emissiveIntensity={0.5} />
      </mesh>
      {/* Point light */}
      <pointLight position={[0, 12, 0]} intensity={2} color="#fff8e0" distance={30} decay={2} />
    </group>
  );
}

function CrowdDots() {
  const dots: JSX.Element[] = [];
  const rows = 8;
  const cols = 30;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = (col - cols / 2) * 1.3 + (Math.random() - 0.5) * 0.4;
      const y = 1.5 + row * 1.1 + (Math.random() - 0.5) * 0.2;
      const z = -16 - row * 0.3;
      const colors = ['#ff4444', '#4444ff', '#44ff44', '#ffff44', '#ff44ff', '#ffffff', '#ff8800'];
      const color = colors[Math.floor(Math.random() * colors.length)];

      dots.push(
        <mesh key={`${row}-${col}`} position={[x, y, z]}>
          <sphereGeometry args={[0.18, 6, 6]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
        </mesh>
      );
    }
  }

  return <group>{dots}</group>;
}

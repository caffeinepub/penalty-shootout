import { useRef } from 'react';
import * as THREE from 'three';

export default function PitchEnvironment() {
  return (
    <group>
      {/* Main pitch plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[40, 60]} />
        <meshStandardMaterial color="#2d7a2d" roughness={0.9} metalness={0} />
      </mesh>

      {/* Pitch stripes */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -15 + i * 6]} receiveShadow>
          <planeGeometry args={[40, 3]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#2d7a2d' : '#348a34'} roughness={0.9} />
        </mesh>
      ))}

      {/* Penalty area markings */}
      <PitchMarkings />

      {/* Goal structure */}
      <GoalStructure />

      {/* Penalty spot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 3.5]}>
        <circleGeometry args={[0.12, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Center circle arc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[3.8, 4, 64, 1, 0, Math.PI]} />
        <meshStandardMaterial color="white" side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function PitchMarkings() {
  const lineColor = 'white';
  const lineH = 0.02;

  return (
    <group>
      {/* Goal line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, lineH, -4.5]}>
        <planeGeometry args={[20, 0.08]} />
        <meshStandardMaterial color={lineColor} />
      </mesh>

      {/* Penalty area box */}
      {/* Left line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5.5, lineH, -1.5]}>
        <planeGeometry args={[0.08, 6]} />
        <meshStandardMaterial color={lineColor} />
      </mesh>
      {/* Right line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5.5, lineH, -1.5]}>
        <planeGeometry args={[0.08, 6]} />
        <meshStandardMaterial color={lineColor} />
      </mesh>
      {/* Front line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, lineH, 1.5]}>
        <planeGeometry args={[11, 0.08]} />
        <meshStandardMaterial color={lineColor} />
      </mesh>

      {/* 6-yard box */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.5, lineH, -3]}>
        <planeGeometry args={[0.06, 3]} />
        <meshStandardMaterial color={lineColor} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.5, lineH, -3]}>
        <planeGeometry args={[0.06, 3]} />
        <meshStandardMaterial color={lineColor} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, lineH, -1.5]}>
        <planeGeometry args={[5, 0.06]} />
        <meshStandardMaterial color={lineColor} />
      </mesh>
    </group>
  );
}

function GoalStructure() {
  const postColor = '#f0f0f0';
  const netColor = '#cccccc';
  const postRadius = 0.06;
  const goalWidth = 7.32;
  const goalHeight = 2.44;
  const goalDepth = 1.5;

  return (
    <group position={[0, 0, -4.5]}>
      {/* Left post */}
      <mesh position={[-goalWidth / 2, goalHeight / 2, 0]} castShadow>
        <cylinderGeometry args={[postRadius, postRadius, goalHeight, 12]} />
        <meshStandardMaterial color={postColor} metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Right post */}
      <mesh position={[goalWidth / 2, goalHeight / 2, 0]} castShadow>
        <cylinderGeometry args={[postRadius, postRadius, goalHeight, 12]} />
        <meshStandardMaterial color={postColor} metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Crossbar */}
      <mesh position={[0, goalHeight, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[postRadius, postRadius, goalWidth, 12]} />
        <meshStandardMaterial color={postColor} metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Back top bar */}
      <mesh position={[0, goalHeight, -goalDepth]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[postRadius * 0.7, postRadius * 0.7, goalWidth, 8]} />
        <meshStandardMaterial color={postColor} metalness={0.2} roughness={0.5} />
      </mesh>

      {/* Back bottom bar */}
      <mesh position={[0, 0.05, -goalDepth]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[postRadius * 0.7, postRadius * 0.7, goalWidth, 8]} />
        <meshStandardMaterial color={postColor} metalness={0.2} roughness={0.5} />
      </mesh>

      {/* Net - back */}
      <mesh position={[0, goalHeight / 2, -goalDepth]}>
        <planeGeometry args={[goalWidth, goalHeight, 12, 8]} />
        <meshStandardMaterial color={netColor} wireframe transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>

      {/* Net - top */}
      <mesh position={[0, goalHeight, -goalDepth / 2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[goalWidth, goalDepth, 12, 4]} />
        <meshStandardMaterial color={netColor} wireframe transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* Net - left side */}
      <mesh position={[-goalWidth / 2, goalHeight / 2, -goalDepth / 2]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[goalDepth, goalHeight, 4, 8]} />
        <meshStandardMaterial color={netColor} wireframe transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* Net - right side */}
      <mesh position={[goalWidth / 2, goalHeight / 2, -goalDepth / 2]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[goalDepth, goalHeight, 4, 8]} />
        <meshStandardMaterial color={netColor} wireframe transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* Goal shadow/base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -goalDepth / 2]}>
        <planeGeometry args={[goalWidth + 0.2, goalDepth]} />
        <meshStandardMaterial color="#1a5c1a" roughness={1} />
      </mesh>
    </group>
  );
}

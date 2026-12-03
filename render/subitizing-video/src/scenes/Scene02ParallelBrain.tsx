import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeStage, type CameraKeyframe} from '../components/ThreeStage';

const KEYFRAMES: CameraKeyframe[] = [
  {frame: 0, pos: [0, 1.9, 10.5], target: [0, 0.9, 0]},
  {frame: 205, pos: [0, 1.4, 8.6], target: [0, 0.9, 0]},
  {frame: 356, pos: [0.3, 1.5, 8.8], target: [0, 0.9, 0]},
];

export const Scene02ParallelBrain: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const prismRotY = interpolate(frame, [0, 357], [0, Math.PI * 0.8]);
  const lockScale = spring({frame: frame - 80, fps, config: {damping: 11}});
  const positions: [number, number, number][] = [
    [-1.4, 0.95, 1.1],
    [-0.48, 1.35, 1.1],
    [0.48, 1.35, 1.1],
    [1.4, 0.95, 1.1],
  ];

  return (
    <AbsoluteFill>
      <ThreeStage
        keyframes={KEYFRAMES}
        fov={40}
        skyTop="#04101B"
        skyBottom="#0A2239"
        fogColor="#071626"
        rimColor="#22C55E"
        dustColor="#38BDF8"
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 0]} receiveShadow>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color="#091524" roughness={0.85} />
        </mesh>

        {/* Cockpit AI Neural Core */}
        <mesh position={[0, 1.4, -0.8]} rotation={[0.2, prismRotY, 0]} castShadow>
          <icosahedronGeometry args={[1.0, 1]} />
          <meshStandardMaterial color="#0EA5E9" roughness={0.2} metalness={0.35} transparent opacity={0.75} />
        </mesh>

        {/* 4 Targets with Instant Green AI Lock */}
        {positions.map((p, idx) => (
          <group key={idx} position={p} scale={lockScale}>
            <mesh castShadow>
              <sphereGeometry args={[0.34, 16, 12]} />
              <meshStandardMaterial color="#22C55E" emissive="#16A34A" emissiveIntensity={0.45} roughness={0.25} />
            </mesh>
            <mesh rotation={[0, 0, frame * 0.04]}>
              <torusGeometry args={[0.48, 0.03, 8, 24]} />
              <meshBasicMaterial color="#4ADE80" />
            </mesh>
          </group>
        ))}
      </ThreeStage>

      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 80,
          right: 80,
          textAlign: 'center',
          opacity: interpolate(frame, [15, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        <div style={{fontSize: 30, fontWeight: 800, color: '#4ADE80', letterSpacing: 3}}>
          COCKPIT AI LOCK // ≤ 4 TARGETS
        </div>
        <div style={{fontSize: 54, fontWeight: 900, color: '#FFFFFF', marginTop: 8}}>
          పారలల్ ప్రాసెసింగ్
        </div>
      </div>
    </AbsoluteFill>
  );
};

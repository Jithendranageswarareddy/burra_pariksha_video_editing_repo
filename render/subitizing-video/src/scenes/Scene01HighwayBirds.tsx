import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeStage, type CameraKeyframe} from '../components/ThreeStage';
import {GlbModel} from '../components/GlbModel';

const KEYFRAMES: CameraKeyframe[] = [
  {frame: 0, pos: [0, 1.3, 12.2], target: [0, 2.2, 0]},
  {frame: 94, pos: [0, 2.4, 8.6], target: [0, 2.7, 0]},
  {frame: 185, pos: [-0.9, 1.8, 10.2], target: [-0.4, 1.35, 0]},
  {frame: 360, pos: [0.9, 1.8, 10.2], target: [0.4, 1.35, 0]},
  {frame: 544, pos: [0.2, 2.0, 10.6], target: [0, 1.9, 0]},
];

export const Scene01HighwayBirds: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const isRedAlert = frame >= 180;
  const panicShake = isRedAlert && frame < 360 ? 0.06 : 0;

  const threeBirdsPositions: [number, number, number][] = [
    [-1.1, 2.8, 0],
    [0, 2.8, 0],
    [1.1, 2.8, 0],
  ];

  const eightBirdsPositions: [number, number, number][] = [
    [-2.1, 1.35, 0],
    [-1.5, 1.35, 0],
    [-0.9, 1.35, 0],
    [-0.3, 1.35, 0],
    [0.3, 1.35, 0],
    [0.9, 1.35, 0],
    [1.5, 1.35, 0],
    [2.1, 1.35, 0],
  ];

  const headlightSweep = interpolate(frame, [0, 545], [-1.2, 1.2]);
  const safeOpacity = interpolate(frame, [94, 114], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const alertOpacity = interpolate(frame, [182, 205], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <ThreeStage
        keyframes={KEYFRAMES}
        fov={42}
        skyTop="#050811"
        skyBottom="#111C33"
        fogColor="#09101E"
        rimColor={isRedAlert ? '#EF4444' : '#22C55E'}
        shakeIntensity={panicShake}
      >
        {/* Night highway asphalt & shoulders */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial color="#0F172A" roughness={0.92} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.48, 2]} receiveShadow>
          <planeGeometry args={[4.4, 50]} />
          <meshStandardMaterial color="#1E293B" roughness={0.85} />
        </mesh>

        {/* Twin volumetric-style headlight beams */}
        <mesh position={[-1.0 + headlightSweep * 0.4, -0.1, 3.5]} rotation={[Math.PI / 2.2, 0, 0]}>
          <coneGeometry args={[1.3, 9.5, 16, 1, true]} />
          <meshBasicMaterial color="#FEF08A" transparent opacity={0.14} depthWrite={false} />
        </mesh>
        <mesh position={[1.0 + headlightSweep * 0.4, -0.1, 3.5]} rotation={[Math.PI / 2.2, 0, 0]}>
          <coneGeometry args={[1.3, 9.5, 16, 1, true]} />
          <meshBasicMaterial color="#FEF08A" transparent opacity={0.14} depthWrite={false} />
        </mesh>

        {/* Utility poles & dual power lines */}
        <mesh position={[-4.2, 1.6, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.16, 4.6, 8]} />
          <meshStandardMaterial color="#334155" roughness={0.8} />
        </mesh>
        <mesh position={[4.2, 1.6, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.16, 4.6, 8]} />
          <meshStandardMaterial color="#334155" roughness={0.8} />
        </mesh>
        <mesh position={[0, 2.8, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 8.6, 6]} />
          <meshStandardMaterial color="#64748B" />
        </mesh>
        <mesh position={[0, 1.35, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 8.6, 6]} />
          <meshStandardMaterial color="#64748B" />
        </mesh>

        {/* 3 Safe Targets on upper wire */}
        {threeBirdsPositions.map((pos, i) => {
          const s = spring({frame: frame - (70 + i * 6), fps, config: {damping: 12}});
          return (
            <GlbModel key={`top-${i}`} assetPath="assets/bird.glb" position={pos} scale={0.75 * s} />
          );
        })}

        {/* 8 Threatening Swarm on lower wire */}
        {eightBirdsPositions.map((pos, i) => {
          const s = spring({frame: frame - (178 + i * 5), fps, config: {damping: 10}});
          return (
            <GlbModel key={`bot-${i}`} assetPath="assets/bird.glb" position={pos} scale={0.62 * s} />
          );
        })}
      </ThreeStage>

      <div
        style={{
          position: 'absolute',
          top: 240,
          right: 100,
          backgroundColor: 'rgba(22, 163, 74, 0.92)',
          color: '#FFFFFF',
          padding: '12px 26px',
          borderRadius: 999,
          fontSize: 32,
          fontWeight: 900,
          boxShadow: '0 0 24px rgba(34, 197, 94, 0.5)',
          opacity: safeOpacity,
        }}
      >
        3 SAFE TARGETS ✓
      </div>

      <div
        style={{
          position: 'absolute',
          top: 640,
          right: 100,
          backgroundColor: 'rgba(220, 38, 38, 0.94)',
          color: '#FFFFFF',
          padding: '12px 26px',
          borderRadius: 999,
          fontSize: 32,
          fontWeight: 900,
          boxShadow: '0 0 28px rgba(239, 68, 68, 0.65)',
          opacity: alertOpacity,
        }}
      >
        ⚠ 8 PREDATORS — ALERT!
      </div>
    </AbsoluteFill>
  );
};

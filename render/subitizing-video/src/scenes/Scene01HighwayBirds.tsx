import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeStage, type CameraKeyframe} from '../components/ThreeStage';
import {GlbModel} from '../components/GlbModel';

const KEYFRAMES: CameraKeyframe[] = [
  {frame: 0, pos: [0, 1.4, 12.2], target: [0, 2.2, 0]},
  {frame: 94, pos: [0, 2.5, 8.8], target: [0, 2.7, 0]},
  {frame: 185, pos: [-0.9, 1.9, 10.2], target: [-0.4, 1.35, 0]},
  {frame: 360, pos: [0.9, 1.9, 10.2], target: [0.4, 1.35, 0]},
  {frame: 544, pos: [0.2, 2.1, 10.5], target: [0, 1.9, 0]},
];

export const Scene01HighwayBirds: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const threeBirdsPositions: [number, number, number][] = [
    [-1.1, 2.8, 0],
    [0, 2.8, 0],
    [1.1, 2.8, 0],
  ];

  const eightBirdsPositions: [number, number, number][] = [
    [-2.45, 1.35, 0],
    [-1.75, 1.35, 0],
    [-1.05, 1.35, 0],
    [-0.35, 1.35, 0],
    [0.35, 1.35, 0],
    [1.05, 1.35, 0],
    [1.75, 1.35, 0],
    [2.45, 1.35, 0],
  ];

  const cloudDrift = interpolate(frame, [0, 545], [-3, 3]);
  const instantBadgeOpacity = interpolate(frame, [94, 114], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const countBadgeOpacity = interpolate(frame, [265, 285], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <ThreeStage keyframes={KEYFRAMES} fov={42}>
        {/* Sunlit rural ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial color="#C8D69B" roughness={0.9} />
        </mesh>

        {/* Highway asphalt strip */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.48, 2]} receiveShadow>
          <planeGeometry args={[4.5, 50]} />
          <meshStandardMaterial color="#475569" roughness={0.85} />
        </mesh>

        {/* Utility poles */}
        <mesh position={[-4.2, 1.6, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.16, 4.6, 8]} />
          <meshStandardMaterial color="#78553A" roughness={0.8} />
        </mesh>
        <mesh position={[4.2, 1.6, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.16, 4.6, 8]} />
          <meshStandardMaterial color="#78553A" roughness={0.8} />
        </mesh>

        {/* Upper & Lower Power Lines */}
        <mesh position={[0, 2.8, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 8.6, 6]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
        <mesh position={[0, 1.35, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 8.6, 6]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>

        {/* Drifting clouds */}
        <mesh position={[cloudDrift - 2, 4.8, -8]}>
          <sphereGeometry args={[0.9, 10, 8]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
        </mesh>
        <mesh position={[cloudDrift + 2.5, 4.3, -10]}>
          <sphereGeometry args={[1.1, 10, 8]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
        </mesh>

        {/* 3 Birds on upper line */}
        {threeBirdsPositions.map((pos, i) => {
          const s = spring({frame: frame - (70 + i * 6), fps, config: {damping: 12}});
          return (
            <GlbModel
              key={`top-${i}`}
              assetPath="assets/bird.glb"
              position={pos}
              scale={0.75 * s}
            />
          );
        })}

        {/* 8 Birds on lower line */}
        {eightBirdsPositions.map((pos, i) => {
          const s = spring({frame: frame - (178 + i * 6), fps, config: {damping: 12}});
          return (
            <GlbModel
              key={`bot-${i}`}
              assetPath="assets/bird.glb"
              position={pos}
              scale={0.65 * s}
            />
          );
        })}
      </ThreeStage>

      {/* Clean floating indicator pills */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          right: 110,
          backgroundColor: 'rgba(22, 163, 74, 0.92)',
          color: '#FFFFFF',
          padding: '12px 26px',
          borderRadius: 999,
          fontSize: 34,
          fontWeight: 800,
          boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
          opacity: instantBadgeOpacity,
        }}
      >
        3 ✓ INSTANT
      </div>

      <div
        style={{
          position: 'absolute',
          top: 660,
          right: 110,
          backgroundColor: 'rgba(234, 88, 12, 0.92)',
          color: '#FFFFFF',
          padding: '12px 26px',
          borderRadius: 999,
          fontSize: 34,
          fontWeight: 800,
          boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
          opacity: countBadgeOpacity,
        }}
      >
        8 • COUNTING...
      </div>
    </AbsoluteFill>
  );
};

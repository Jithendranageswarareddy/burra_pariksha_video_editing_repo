import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeStage, type CameraKeyframe} from '../components/ThreeStage';
import {GlbModel} from '../components/GlbModel';

const KEYFRAMES: CameraKeyframe[] = [
  {frame: 0, pos: [-1.8, 4.2, 5.6], target: [-1.6, 0.2, 0]},
  {frame: 180, pos: [-1.4, 3.8, 5.0], target: [-1.4, 0.2, 0]},
  {frame: 286, pos: [1.8, 3.6, 5.2], target: [1.6, 0.2, 0]},
];

export const Scene04EggsPlate: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const leftEggs: [number, number, number][] = [
    [-2.0, 0.08, -0.2],
    [-1.4, 0.08, 0.25],
    [-1.2, 0.08, -0.35],
  ];

  const rightEggs: [number, number, number][] = [
    [1.1, 0.08, -0.35],
    [1.6, 0.08, -0.4],
    [2.1, 0.08, -0.2],
    [1.2, 0.08, 0.2],
    [1.7, 0.08, 0.15],
    [2.15, 0.08, 0.3],
    [1.55, 0.08, 0.5],
  ];

  const leftPop = spring({frame: frame - 75, fps, config: {damping: 12}});
  const rightPop = spring({frame: frame - 190, fps, config: {damping: 12}});

  return (
    <AbsoluteFill>
      <ThreeStage
        keyframes={KEYFRAMES}
        fov={38}
        skyTop="#FEF3C7"
        skyBottom="#F7F4EC"
        fogColor="#FFFBEB"
      >
        {/* Warm sunlit wooden kitchen table */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[24, 16]} />
          <meshStandardMaterial color="#D6B083" roughness={0.75} />
        </mesh>

        {/* Left Ceramic Plate + 3 Eggs */}
        <GlbModel assetPath="assets/plate.glb" position={[-1.6, 0.01, 0]} scale={1.15} />
        {leftEggs.map((p, i) => (
          <GlbModel key={`le-${i}`} assetPath="assets/egg.glb" position={p} scale={0.75 * leftPop} />
        ))}

        {/* Right Ceramic Plate + 7 Eggs */}
        <GlbModel assetPath="assets/plate.glb" position={[1.6, 0.01, 0]} scale={1.25} />
        {rightEggs.map((p, i) => (
          <GlbModel key={`re-${i}`} assetPath="assets/egg.glb" position={p} scale={0.68 * rightPop} />
        ))}
      </ThreeStage>

      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 80,
          backgroundColor: 'rgba(22, 163, 74, 0.92)',
          color: '#FFFFFF',
          padding: '12px 26px',
          borderRadius: 999,
          fontSize: 32,
          fontWeight: 800,
          opacity: interpolate(frame, [75, 95], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        3 EGGS ✓ INSTANT
      </div>

      <div
        style={{
          position: 'absolute',
          top: 240,
          right: 110,
          backgroundColor: 'rgba(234, 88, 12, 0.92)',
          color: '#FFFFFF',
          padding: '12px 26px',
          borderRadius: 999,
          fontSize: 32,
          fontWeight: 800,
          opacity: interpolate(frame, [190, 210], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        7 EGGS • COUNT
      </div>
    </AbsoluteFill>
  );
};

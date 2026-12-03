import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeStage, type CameraKeyframe} from '../components/ThreeStage';
import {GlbModel} from '../components/GlbModel';

const KEYFRAMES: CameraKeyframe[] = [
  {frame: 0, pos: [-1.8, 3.8, 5.4], target: [-1.6, 0.1, 0]},
  {frame: 100, pos: [1.8, 3.8, 5.4], target: [1.6, 0.1, 0]},
  {frame: 316, pos: [0, 5.2, 7.6], target: [0, 0.2, 0]},
];

export const Scene05KeysTrayRule: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const twoKeys: {pos: [number, number, number]; rot: [number, number, number]}[] = [
    {pos: [-1.9, 0.12, -0.15], rot: [0, 0.3, 0]},
    {pos: [-1.3, 0.12, 0.25], rot: [0, -0.4, 0]},
  ];

  const sixKeys: {pos: [number, number, number]; rot: [number, number, number]}[] = [
    {pos: [0.95, 0.12, -0.38], rot: [0, 0.3, 0]},
    {pos: [1.6, 0.12, -0.38], rot: [0, -0.2, 0]},
    {pos: [2.2, 0.12, -0.35], rot: [0, 0.9, 0]},
    {pos: [0.95, 0.12, 0.32], rot: [0, -0.6, 0]},
    {pos: [1.6, 0.12, 0.34], rot: [0, 0.15, 0]},
    {pos: [2.2, 0.12, 0.32], rot: [0, 1.4, 0]},
  ];

  const ruleProgress = spring({frame: frame - 160, fps, config: {damping: 14}});

  return (
    <AbsoluteFill>
      <ThreeStage
        keyframes={KEYFRAMES}
        fov={38}
        skyTop="#090D16"
        skyBottom="#1A2234"
        fogColor="#0D1322"
        rimColor="#F59E0B"
        shakeIntensity={frame >= 90 && frame < 165 ? 0.035 : 0}
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[24, 16]} />
          <meshStandardMaterial color="#111827" roughness={0.85} />
        </mesh>

        <GlbModel assetPath="assets/tray.glb" position={[-1.6, 0, 0]} scale={0.95} />
        {twoKeys.map((k, i) => (
          <GlbModel key={`lk-${i}`} assetPath="assets/key.glb" position={k.pos} rotation={k.rot} scale={0.8} />
        ))}

        <GlbModel assetPath="assets/tray.glb" position={[1.6, 0, 0]} scale={1.05} />
        {sixKeys.map((k, i) => (
          <GlbModel key={`rk-${i}`} assetPath="assets/key.glb" position={k.pos} rotation={k.rot} scale={0.72} />
        ))}
      </ThreeStage>

      {frame >= 155 && (
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 80,
            right: 80,
            display: 'flex',
            justifyContent: 'center',
            gap: 24,
            transform: `scale(${ruleProgress})`,
            opacity: interpolate(frame, [155, 175], [0, 1], {extrapolateRight: 'clamp'}),
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(22, 163, 74, 0.94)',
              color: '#FFFFFF',
              padding: '18px 30px',
              borderRadius: 20,
              fontSize: 34,
              fontWeight: 900,
              boxShadow: '0 0 28px rgba(34, 197, 94, 0.45)',
            }}
          >
            ≤ 4 PARALLEL LOCK
          </div>
          <div
            style={{
              backgroundColor: 'rgba(220, 38, 38, 0.94)',
              color: '#FFFFFF',
              padding: '18px 30px',
              borderRadius: 20,
              fontSize: 34,
              fontWeight: 900,
              boxShadow: '0 0 28px rgba(239, 68, 68, 0.45)',
            }}
          >
            ≥ 5 SERIAL SCAN
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

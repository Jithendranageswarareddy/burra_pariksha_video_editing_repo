import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeStage, type CameraKeyframe} from '../components/ThreeStage';
import {GlbModel} from '../components/GlbModel';

const KEYFRAMES: CameraKeyframe[] = [
  {frame: 0, pos: [-1.8, 3.8, 5.2], target: [-1.6, 0.1, 0]},
  {frame: 100, pos: [1.8, 3.8, 5.0], target: [1.6, 0.1, 0]},
  {frame: 316, pos: [0, 5.0, 7.4], target: [0, 0.2, 0]},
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
        skyTop="#E2E8F0"
        skyBottom="#F7F4EC"
        fogColor="#F8FAFC"
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[24, 16]} />
          <meshStandardMaterial color="#E7DFD1" roughness={0.85} />
        </mesh>

        {/* Left Wooden Tray + 2 Keys */}
        <GlbModel assetPath="assets/tray.glb" position={[-1.6, 0, 0]} scale={0.95} />
        {twoKeys.map((k, i) => (
          <GlbModel key={`lk-${i}`} assetPath="assets/key.glb" position={k.pos} rotation={k.rot} scale={0.8} />
        ))}

        {/* Right Wooden Tray + 6 Keys */}
        <GlbModel assetPath="assets/tray.glb" position={[1.6, 0, 0]} scale={1.05} />
        {sixKeys.map((k, i) => (
          <GlbModel key={`rk-${i}`} assetPath="assets/key.glb" position={k.pos} rotation={k.rot} scale={0.72} />
        ))}
      </ThreeStage>

      {frame >= 155 && (
        <div
          style={{
            position: 'absolute',
            top: 240,
            left: 80,
            right: 80,
            display: 'flex',
            justifyContent: 'center',
            gap: 28,
            transform: `scale(${ruleProgress})`,
            opacity: interpolate(frame, [155, 175], [0, 1], {extrapolateRight: 'clamp'}),
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(37, 99, 235, 0.94)',
              color: '#FFFFFF',
              padding: '18px 34px',
              borderRadius: 20,
              fontSize: 36,
              fontWeight: 900,
              boxShadow: '0 10px 30px rgba(37, 99, 235, 0.25)',
            }}
          >
            ≤ 4 PARALLEL
          </div>
          <div
            style={{
              backgroundColor: 'rgba(234, 88, 12, 0.94)',
              color: '#FFFFFF',
              padding: '18px 34px',
              borderRadius: 20,
              fontSize: 36,
              fontWeight: 900,
              boxShadow: '0 10px 30px rgba(234, 88, 12, 0.25)',
            }}
          >
            ≥ 5 SERIAL
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

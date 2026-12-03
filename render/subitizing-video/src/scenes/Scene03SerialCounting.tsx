import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {ThreeStage, type CameraKeyframe} from '../components/ThreeStage';

const KEYFRAMES: CameraKeyframe[] = [
  {frame: 0, pos: [-0.8, 2.0, 10.2], target: [-0.2, 0.8, 0]},
  {frame: 248, pos: [0.8, 1.7, 9.2], target: [0.2, 0.8, 0]},
  {frame: 330, pos: [0.3, 1.8, 9.5], target: [0, 0.8, 0]},
];

export const Scene03SerialCounting: React.FC = () => {
  const frame = useCurrentFrame();
  const alarmPulse = Math.sin(frame * 0.45) > 0 ? 1 : 0.25;
  const activeIndex = Math.min(5, Math.floor(Math.max(0, frame - 85) / 30));

  const positions: [number, number, number][] = [
    [-1.3, 1.4, 0],
    [0, 1.4, 0],
    [1.3, 1.4, 0],
    [-1.3, 0.3, 0],
    [0, 0.3, 0],
    [1.3, 0.3, 0],
  ];

  return (
    <AbsoluteFill>
      <ThreeStage
        keyframes={KEYFRAMES}
        fov={40}
        skyTop="#1A0606"
        skyBottom="#2C0B0E"
        fogColor="#1F080A"
        rimColor="#EF4444"
        shakeIntensity={frame >= 15 && frame < 120 ? 0.05 : 0}
        dustColor="#FCA5A5"
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color="#18080A" roughness={0.88} />
        </mesh>

        {positions.map((p, idx) => {
          const isReached = frame >= 85 + idx * 30;
          const isCurrent = idx === activeIndex && frame >= 85;
          return (
            <group key={idx} position={p} scale={isCurrent ? 1.15 : 0.9}>
              <mesh castShadow>
                <sphereGeometry args={[0.38, 16, 12]} />
                <meshStandardMaterial
                  color={isReached ? '#EF4444' : '#475569'}
                  emissive={isCurrent ? '#DC2626' : '#000000'}
                  emissiveIntensity={isCurrent ? 0.65 : 0}
                  roughness={0.35}
                />
              </mesh>
            </group>
          );
        })}
      </ThreeStage>

      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 80,
          right: 80,
          textAlign: 'center',
          opacity: interpolate(frame, [0, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 900,
            color: '#EF4444',
            opacity: alarmPulse,
            letterSpacing: 3,
          }}
        >
          ⚠ OVERLOAD ALARM — MANUAL SERIAL SCAN
        </div>
        <div style={{fontSize: 54, fontWeight: 900, color: '#FFFFFF', marginTop: 8}}>
          సీరియల్ కౌంటింగ్: {frame >= 85 ? activeIndex + 1 : 0} / 6
        </div>
      </div>
    </AbsoluteFill>
  );
};

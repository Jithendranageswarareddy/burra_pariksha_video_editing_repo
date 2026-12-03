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
  const titleOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const positions: [number, number, number][] = [
    [-1.4, 1.4, 0],
    [0, 1.4, 0],
    [1.4, 1.4, 0],
    [-1.4, 0.3, 0],
    [0, 0.3, 0],
    [1.4, 0.3, 0],
  ];

  const activeIndex = Math.min(5, Math.floor(Math.max(0, frame - 85) / 30));

  return (
    <AbsoluteFill>
      <ThreeStage
        keyframes={KEYFRAMES}
        fov={40}
        skyTop="#FFEDD5"
        skyBottom="#F7F4EC"
        fogColor="#FFF7ED"
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color="#EFE7DA" roughness={0.88} />
        </mesh>

        {positions.map((p, idx) => {
          const isReached = frame >= 85 + idx * 30;
          const isCurrent = idx === activeIndex && frame >= 85;
          return (
            <mesh
              key={idx}
              position={p}
              scale={isCurrent ? 0.48 : 0.38}
              castShadow
            >
              <sphereGeometry args={[1, 18, 14]} />
              <meshStandardMaterial
                color={isReached ? '#EA580C' : '#CBD5E1'}
                roughness={0.35}
                emissive={isCurrent ? '#EA580C' : '#000000'}
                emissiveIntensity={isCurrent ? 0.35 : 0}
              />
            </mesh>
          );
        })}
      </ThreeStage>

      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 80,
          right: 80,
          textAlign: 'center',
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontSize: 58,
            fontWeight: 900,
            color: '#1E293B',
            fontFamily: '"Noto Sans Telugu", system-ui, sans-serif',
          }}
        >
          సీరియల్ కౌంటింగ్ (5+)
        </div>
        <div style={{fontSize: 30, fontWeight: 700, color: '#EA580C', marginTop: 8}}>
          COUNTING ONE BY ONE: {frame >= 85 ? activeIndex + 1 : 0} / 6
        </div>
      </div>
    </AbsoluteFill>
  );
};

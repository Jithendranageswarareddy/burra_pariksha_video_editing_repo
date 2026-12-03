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

  const prismRotY = interpolate(frame, [0, 357], [0, Math.PI * 0.65]);
  const sphereScale = spring({frame: frame - 85, fps, config: {damping: 11}});
  const labelOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const positions: [number, number, number][] = [
    [-1.6, 0.9, 1.2],
    [-0.55, 1.3, 1.2],
    [0.55, 1.3, 1.2],
    [1.6, 0.9, 1.2],
  ];

  return (
    <AbsoluteFill>
      <ThreeStage
        keyframes={KEYFRAMES}
        fov={40}
        skyTop="#DBEAFE"
        skyBottom="#F7F4EC"
        fogColor="#EFF6FF"
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 0]} receiveShadow>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color="#F1EDE2" roughness={0.85} />
        </mesh>

        {/* Stylized translucent brain prism */}
        <mesh position={[0, 1.4, -0.8]} rotation={[0.2, prismRotY, 0]} castShadow>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#2563EB"
            roughness={0.2}
            metalness={0.15}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* 4 Parallel Spheres illuminated simultaneously */}
        {positions.map((p, idx) => (
          <mesh key={idx} position={p} scale={0.42 * sphereScale} castShadow>
            <sphereGeometry args={[1, 18, 14]} />
            <meshStandardMaterial color="#0EA5E9" roughness={0.25} emissive="#2563EB" emissiveIntensity={0.25} />
          </mesh>
        ))}
      </ThreeStage>

      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 80,
          right: 80,
          textAlign: 'center',
          opacity: labelOpacity,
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
          పారలల్ ప్రాసెసింగ్ (≤ 4)
        </div>
        <div style={{fontSize: 30, fontWeight: 700, color: '#2563EB', marginTop: 8}}>
          ONE GLANCE • NO EYE MOVEMENT
        </div>
      </div>
    </AbsoluteFill>
  );
};

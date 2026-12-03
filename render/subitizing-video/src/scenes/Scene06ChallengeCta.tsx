import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeStage, type CameraKeyframe} from '../components/ThreeStage';
import {GlbModel} from '../components/GlbModel';

const KEYFRAMES: CameraKeyframe[] = [
  {frame: 0, pos: [0, 2.7, 10.6], target: [0, 0.6, 0]},
  {frame: 193, pos: [0, 2.7, 10.6], target: [0, 0.6, 0]},
  {frame: 399, pos: [0, 2.9, 11.4], target: [0, 0.8, 0]},
];

export const Scene06ChallengeCta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const ctaScale = spring({frame: frame - 210, fps, config: {damping: 12}});
  const questionOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <ThreeStage
        keyframes={KEYFRAMES}
        fov={40}
        skyTop="#070B14"
        skyBottom="#141F38"
        fogColor="#0A101E"
        rimColor="#FF6B2B"
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} receiveShadow>
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color="#0F172A" roughness={0.85} />
        </mesh>

        {/* 5 Distinct 3D Objects on Pedestal */}
        <GlbModel assetPath="assets/bird.glb" position={[-1.9, 0.2, 0.2]} scale={0.75} />
        <GlbModel assetPath="assets/egg.glb" position={[-0.95, 0.1, -0.3]} scale={0.95} />
        <GlbModel assetPath="assets/key.glb" position={[0, 0.25, 0.3]} rotation={[0.4, 0.5, 0]} scale={0.95} />
        <mesh position={[0.95, 0.4, -0.2]} castShadow>
          <boxGeometry args={[0.62, 0.62, 0.62]} />
          <meshStandardMaterial color="#FF6B2B" roughness={0.35} />
        </mesh>
        <mesh position={[1.9, 0.45, 0.15]} castShadow>
          <octahedronGeometry args={[0.45]} />
          <meshStandardMaterial color="#38BDF8" roughness={0.3} />
        </mesh>
      </ThreeStage>

      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 80,
          right: 80,
          textAlign: 'center',
          opacity: questionOpacity,
        }}
      >
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            color: '#FFFFFF',
            textShadow: '0 4px 18px rgba(0,0,0,0.85)',
            fontFamily: '"Noto Sans Telugu", system-ui, sans-serif',
          }}
        >
          ఎన్ని వస్తువులు కనిపిస్తున్నాయి?
        </div>
        <div style={{fontSize: 30, fontWeight: 800, color: '#FF6B2B', marginTop: 10}}>
          COMMENT YOUR ANSWER BELOW!
        </div>
      </div>

      {frame >= 205 && (
        <div
          style={{
            position: 'absolute',
            top: 430,
            left: 110,
            right: 110,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${ctaScale})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FF6B2B',
              color: '#FFFFFF',
              padding: '22px 46px',
              borderRadius: 999,
              fontSize: 38,
              fontWeight: 900,
              boxShadow: '0 0 36px rgba(255, 107, 43, 0.65)',
              fontFamily: '"Noto Sans Telugu", system-ui, sans-serif',
            }}
          >
            FOLLOW: బుర్ర పరీక్ష (BURRA PARIKSHA)
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

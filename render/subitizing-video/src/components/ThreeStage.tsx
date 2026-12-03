import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';

export type CameraKeyframe = {
  frame: number;
  pos: [number, number, number];
  target: [number, number, number];
};

const CameraRig: React.FC<{keyframes: CameraKeyframe[]; shakeIntensity?: number}> = ({
  keyframes,
  shakeIntensity = 0,
}) => {
  const frame = useCurrentFrame();
  const {camera} = useThree();

  let p: [number, number, number] = keyframes[0].pos;
  let t: [number, number, number] = keyframes[0].target;

  if (keyframes.length >= 2) {
    let i = 0;
    while (i < keyframes.length - 2 && frame > keyframes[i + 1].frame) {
      i++;
    }
    const a = keyframes[i];
    const b = keyframes[i + 1];
    const progress = interpolate(frame, [a.frame, b.frame], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    p = [
      a.pos[0] + (b.pos[0] - a.pos[0]) * progress,
      a.pos[1] + (b.pos[1] - a.pos[1]) * progress,
      a.pos[2] + (b.pos[2] - a.pos[2]) * progress,
    ];
    t = [
      a.target[0] + (b.target[0] - a.target[0]) * progress,
      a.target[1] + (b.target[1] - a.target[1]) * progress,
      a.target[2] + (b.target[2] - a.target[2]) * progress,
    ];
  }

  const sx = shakeIntensity > 0 ? Math.sin(frame * 2.1) * shakeIntensity : 0;
  const sy = shakeIntensity > 0 ? Math.cos(frame * 2.7) * shakeIntensity * 0.7 : 0;

  camera.position.set(p[0] + sx, p[1] + sy, p[2]);
  camera.lookAt(t[0], t[1], t[2]);
  return null;
};

const FloatingDust: React.FC<{count?: number; color?: string}> = ({
  count = 32,
  color = '#CBD5E1',
}) => {
  const frame = useCurrentFrame();
  const motes = useMemo(
    () =>
      Array.from({length: count}, (_, i) => ({
        x: (random(`dx-${i}`) - 0.5) * 10,
        y: random(`dy-${i}`) * 5 + 0.2,
        z: (random(`dz-${i}`) - 0.5) * 10,
        speed: 0.008 + random(`ds-${i}`) * 0.015,
        size: 0.02 + random(`dr-${i}`) * 0.03,
      })),
    [count],
  );

  return (
    <group>
      {motes.map((m, idx) => (
        <mesh
          key={idx}
          position={[
            m.x + Math.sin(frame * m.speed + idx) * 0.25,
            m.y + Math.cos(frame * m.speed * 0.8 + idx) * 0.18,
            m.z,
          ]}
        >
          <sphereGeometry args={[m.size, 6, 6]} />
          <meshBasicMaterial color={color} transparent opacity={0.45} />
        </mesh>
      ))}
    </group>
  );
};

export const ThreeStage: React.FC<{
  keyframes: CameraKeyframe[];
  fov?: number;
  skyTop?: string;
  skyBottom?: string;
  fogColor?: string;
  rimColor?: string;
  shakeIntensity?: number;
  dustColor?: string;
  children: React.ReactNode;
}> = ({
  keyframes,
  fov = 40,
  skyTop = '#070B14',
  skyBottom = '#11192C',
  fogColor = '#0A0F1C',
  rimColor = '#FF4F1A',
  shakeIntensity = 0,
  dustColor = '#94A3B8',
  children,
}) => {
  const {width, height} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, ${skyBottom} 0%, ${skyTop} 85%)`,
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{fov, near: 0.1, far: 100, position: keyframes[0].pos}}
      >
        <fog attach="fog" args={[fogColor, 12, 36]} />
        <hemisphereLight args={['#334155', '#090D16', 0.6]} />
        <directionalLight
          position={[6, 12, 8]}
          intensity={1.55}
          color="#E2E8F0"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-7, 4, -6]} intensity={0.95} color={rimColor} />
        <CameraRig keyframes={keyframes} shakeIntensity={shakeIntensity} />
        <FloatingDust color={dustColor} />
        {children}
      </ThreeCanvas>
      {/* Subtle cinematic vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 50% 45%, transparent 55%, rgba(2, 6, 15, 0.58) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

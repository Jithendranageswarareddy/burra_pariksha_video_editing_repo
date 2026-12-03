import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export type CameraKeyframe = {
  frame: number;
  pos: [number, number, number];
  target: [number, number, number];
};

const CameraRig: React.FC<{keyframes: CameraKeyframe[]}> = ({keyframes}) => {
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

  camera.position.set(p[0], p[1], p[2]);
  camera.lookAt(t[0], t[1], t[2]);
  return null;
};

export const ThreeStage: React.FC<{
  keyframes: CameraKeyframe[];
  fov?: number;
  skyTop?: string;
  skyBottom?: string;
  fogColor?: string;
  children: React.ReactNode;
}> = ({
  keyframes,
  fov = 40,
  skyTop = '#7CC4FA',
  skyBottom = '#EAF5FF',
  fogColor = '#EAF5FF',
  children,
}) => {
  const {width, height} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${skyTop} 0%, ${skyBottom} 68%, #F7F4EC 100%)`,
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{fov, near: 0.1, far: 100, position: keyframes[0].pos}}
      >
        <fog attach="fog" args={[fogColor, 18, 52]} />
        <hemisphereLight args={['#E0F2FE', '#D6C5A5', 0.9]} />
        <directionalLight
          position={[8, 14, 10]}
          intensity={1.75}
          color="#FFF7ED"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-6, 6, -8]} intensity={0.45} color="#BFDBFE" />
        <CameraRig keyframes={keyframes} />
        {children}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

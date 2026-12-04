import React, {useMemo} from 'react';
import {random, useCurrentFrame} from 'remotion';
import {AnimatedGlbActor} from './AnimatedGlbActor';

const EARTHY_TINTS = ['#3F4D5E', '#5E4B3B', '#465748', '#564B5E', '#6B5942', '#3D4849'];

export const CivilianCrowd: React.FC<{
  count?: number;
  spreadX?: number;
  spreadZ?: number;
  center?: [number, number, number];
  moveRadius?: number;
  speed?: number;
  seedPrefix?: string;
}> = ({
  count = 24,
  spreadX = 5.4,
  spreadZ = 5.2,
  center = [0, 0, 0],
  moveRadius = 0.0,
  speed = 0.15,
  seedPrefix = 'crowd',
}) => {
  const frame = useCurrentFrame();

  const members = useMemo(
    () =>
      Array.from({length: count}, (_, i) => {
        const useMichelle = random(`${seedPrefix}-m-${i}`) > 0.55;
        const baseScale = useMichelle ? 0.85 : 0.92;
        return {
          assetPath: useMichelle
            ? 'project_assets/models/Michelle.glb'
            : 'project_assets/models/CesiumMan.glb',
          x: (random(`${seedPrefix}-x-${i}`) - 0.5) * spreadX,
          z: (random(`${seedPrefix}-z-${i}`) - 0.5) * spreadZ,
          rotY: (random(`${seedPrefix}-r-${i}`) - 0.5) * Math.PI * 2,
          scale: baseScale * (0.88 + random(`${seedPrefix}-s-${i}`) * 0.24),
          clipOffsetSec: random(`${seedPrefix}-o-${i}`) * 3.0,
          tintColor: EARTHY_TINTS[i % EARTHY_TINTS.length],
          phase: random(`${seedPrefix}-p-${i}`) * Math.PI * 2,
        };
      }),
    [count, spreadX, spreadZ, seedPrefix],
  );

  return (
    <group position={center}>
      {members.map((m, i) => {
        const dx = moveRadius > 0 ? Math.sin(frame * 0.035 * speed + m.phase) * moveRadius : 0;
        const dz = moveRadius > 0 ? Math.cos(frame * 0.03 * speed + m.phase) * moveRadius : 0;
        const dyRot = moveRadius > 0 ? Math.atan2(dx, dz) * 0.35 : 0;
        return (
          <AnimatedGlbActor
            key={`${seedPrefix}-${i}`}
            assetPath={m.assetPath}
            position={[m.x + dx, 0, m.z + dz]}
            rotation={[0, m.rotY + dyRot, 0]}
            scale={m.scale}
            tintColor={m.tintColor}
            clipOffsetSec={m.clipOffsetSec}
            speed={speed}
          />
        );
      })}
    </group>
  );
};

import React, {useMemo} from 'react';
import {random, useCurrentFrame} from 'remotion';
import {AnimatedGlbActor} from './AnimatedGlbActor';

// Strictly desaturated earthy tones (no near-white tint)
const EARTHY_TINTS = [
  '#4A3B31', // muted earth brown
  '#3D4249', // charcoal slate
  '#364454', // faded denim blue
  '#4F483E', // weathered taupe
  '#3B453F', // dusty moss
  '#4D3D38', // dark terracotta mud
];

export const CivilianCrowd: React.FC<{
  count?: number;
  innerClearRadius?: number;
  outerRadius?: number;
  center?: [number, number, number];
  crowdState?: 'idle' | 'walk' | 'run';
  seedPrefix?: string;
  humansOnly?: boolean;
}> = ({
  count = 32,
  innerClearRadius = 2.25,
  outerRadius = 4.6,
  center = [0, 0, 0],
  crowdState = 'idle',
  seedPrefix = 'crowd',
  humansOnly = false,
}) => {
  const frame = useCurrentFrame();

  const members = useMemo(
    () =>
      Array.from({length: count}, (_, i) => {
        const useXbot = !humansOnly && random(`${seedPrefix}-xbot-${i}`) > 0.45;
        const baseScale = useXbot ? 0.92 : 0.94;
        const angle = (i / count) * Math.PI * 2 + (random(`${seedPrefix}-a-${i}`) - 0.5) * 0.28;
        const rad = innerClearRadius + random(`${seedPrefix}-r-${i}`) * (outerRadius - innerClearRadius);
        return {
          assetPath: useXbot
            ? 'project_assets/models/Xbot.glb'
            : 'project_assets/models/CesiumMan.glb',
          useXbot,
          x: Math.cos(angle) * rad,
          z: Math.sin(angle) * rad,
          angle,
          rad,
          rotY: Math.atan2(-Math.cos(angle), -Math.sin(angle)) + (random(`${seedPrefix}-ry-${i}`) - 0.5) * 0.5,
          scale: baseScale * (0.9 + random(`${seedPrefix}-s-${i}`) * 0.2),
          clipOffsetSec: random(`${seedPrefix}-o-${i}`) * 2.5,
          tintColor: EARTHY_TINTS[i % EARTHY_TINTS.length],
          phase: random(`${seedPrefix}-p-${i}`) * Math.PI * 2,
        };
      }),
    [count, innerClearRadius, outerRadius, seedPrefix, humansOnly],
  );

  const isMoving = crowdState === 'walk' || crowdState === 'run';
  const animSpeed = crowdState === 'run' ? 1.45 : crowdState === 'walk' ? 0.95 : 0.15;

  return (
    <group position={center} name={`crowd-group-${count}`}>
      {members.map((m, i) => {
        const orbitAngle = isMoving
          ? m.angle + Math.sin(frame * 0.025 * animSpeed + m.phase) * 0.22
          : m.angle;
        const px = isMoving ? Math.cos(orbitAngle) * m.rad : m.x;
        const pz = isMoving ? Math.sin(orbitAngle) * m.rad : m.z;
        const clipForActor: 'idle' | 'walk' | 'run' = m.useXbot ? crowdState : 'walk';
        const effectiveSpeed = !m.useXbot && crowdState === 'idle' ? 0.0 : animSpeed;
        return (
          <AnimatedGlbActor
            key={`${seedPrefix}-${i}`}
            assetPath={m.assetPath}
            position={[px, 0, pz]}
            rotation={[0, m.rotY, 0]}
            scale={m.scale}
            tintColor={m.tintColor}
            clipName={clipForActor}
            clipOffsetSec={m.clipOffsetSec}
            speed={effectiveSpeed}
          />
        );
      })}
    </group>
  );
};

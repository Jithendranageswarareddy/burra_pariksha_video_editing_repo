import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {GlbModel} from '../components/GlbModel';
import {VolumetricBeam} from '../components/ThreeStage';

const EGGS_3_POS: [number, number, number][] = [
  [-0.36, 1.23, 0.16],
  [0.36, 1.23, 0.16],
  [0.0, 1.23, -0.34],
];

const EGGS_7_POS: [number, number, number][] = [
  [-0.45, 1.23, -0.26],
  [0.02, 1.23, -0.36],
  [0.44, 1.23, -0.22],
  [-0.25, 1.23, 0.10],
  [0.18, 1.23, 0.08],
  [-0.08, 1.23, 0.44],
  [0.38, 1.23, 0.38],
];

const KEYS_2_POS: {pos: [number, number, number]; rot: number}[] = [
  {pos: [-0.36, 1.24, -0.14], rot: 0.25},
  {pos: [0.36, 1.24, 0.18], rot: -0.35},
];

const KEYS_6_POS: {pos: [number, number, number]; rot: number}[] = [
  {pos: [-0.46, 1.24, -0.28], rot: 0.45},
  {pos: [0.04, 1.24, -0.34], rot: -0.9},
  {pos: [0.46, 1.24, -0.18], rot: 1.2},
  {pos: [-0.38, 1.24, 0.24], rot: -0.4},
  {pos: [0.12, 1.24, 0.16], rot: 2.1},
  {pos: [0.48, 1.24, 0.34], rot: -1.4},
];

export const World03HumanLife: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();

  // Beats 15..17: Kitchen eggs; Beats 18..21: Entryway keys
  const isKeysPhase = frame >= 1519;

  // Reveal eggs nicely on Beat 16 (1314..1428)
  const eggsDrop = interpolate(frame, [1314, 1345], [0.5, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Flashlight sweep on 7 eggs in Beat 17 (1428..1519)
  const scanEggIdx = interpolate(frame, [1434, 1514], [0, 6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanEggX = 1.35 + EGGS_7_POS[Math.round(scanEggIdx)]?.[0];

  // Flashlight sweep on 6 keys in Beat 19 & 21
  const scanKeyIdx =
    frame >= 1760
      ? interpolate(frame, [1765, 1830], [0, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
      : interpolate(frame, [1605, 1665], [0, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scanKeyX = 1.35 + KEYS_6_POS[Math.round(scanKeyIdx)]?.pos[0];

  return (
    <group visible={visible}>
      {/* Heavy dark walnut tabletop */}
      <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[7.4, 0.2, 4.2]} />
        <meshStandardMaterial color="#241911" roughness={0.78} metalness={0.05} />
      </mesh>
      {/* Dim room floor & wall behind table */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#110D0A" roughness={0.92} />
      </mesh>
      <mesh position={[0, 3.5, -3.5]} receiveShadow>
        <boxGeometry args={[16, 10, 0.4]} />
        <meshStandardMaterial color="#191410" roughness={0.9} />
      </mesh>

      {/* Warm morning window shaft cutting across LEFT side (-1.35, clear parallel zone) */}
      <pointLight position={[-1.4, 4.2, 1.2]} color="#FFE4A8" intensity={4.8} distance={10} />
      <VolumetricBeam
        position={[-1.6, 6.2, 0.3]}
        rotation={[0, 0, -0.14]}
        radiusTop={0.5}
        radiusBottom={1.9}
        height={5.8}
        color="#FFD68A"
        opacity={0.16}
      />

      {/* Phase 1: Kitchen Eggs (Left plate: 3 eggs, Right plate: 7 eggs) */}
      {!isKeysPhase && (
        <group>
          <GlbModel assetPath="assets/plate.glb" position={[-1.35, 1.1, 0]} scale={0.92} />
          {EGGS_3_POS.map(([ex, ey, ez], idx) => (
            <GlbModel
              key={`e3-${idx}`}
              assetPath="assets/egg.glb"
              position={[-1.35 + ex, ey + eggsDrop, ez]}
              scale={0.72}
              emissiveColor="#FF9F2E"
              emissiveIntensity={frame >= 1314 && frame < 1428 ? 0.16 : 0.05}
            />
          ))}

          <GlbModel assetPath="assets/plate.glb" position={[1.35, 1.1, 0]} scale={0.92} />
          {EGGS_7_POS.map(([ex, ey, ez], idx) => {
            const lit = frame >= 1428 && Math.abs(scanEggIdx - idx) < 0.75;
            return (
              <GlbModel
                key={`e7-${idx}`}
                assetPath="assets/egg.glb"
                position={[1.35 + ex, ey, ez]}
                scale={0.62}
                emissiveColor={lit ? '#FF9F2E' : '#1E1410'}
                emissiveIntensity={lit ? 0.42 : 0}
              />
            );
          })}

          {frame >= 1428 && (
            <VolumetricBeam
              position={[scanEggX, 4.4, 0.1]}
              radiusTop={0.08}
              radiusBottom={0.5}
              height={3.2}
              color="#FFE08A"
              opacity={0.22}
            />
          )}
        </group>
      )}

      {/* Phase 2: Entryway Keys (Left tray: 2 keys, Right tray: 6 scattered keys) */}
      {isKeysPhase && (
        <group>
          <GlbModel assetPath="assets/tray.glb" position={[-1.35, 1.1, 0]} scale={0.85} />
          {KEYS_2_POS.map((k, idx) => (
            <GlbModel
              key={`k2-${idx}`}
              assetPath="assets/key.glb"
              position={[-1.35 + k.pos[0], k.pos[1], k.pos[2]]}
              rotation={[0, k.rot, 0]}
              scale={0.95}
              emissiveColor="#FFAA33"
              emissiveIntensity={frame < 1599 || (frame >= 1669 && frame < 1760) ? 0.25 : 0.08}
            />
          ))}

          {/* Beat 20 adds a 3rd key in sunlit cluster to match "తక్కువ సంఖ్య ఉంటే..." */}
          {frame >= 1669 && frame < 1760 && (
            <GlbModel
              assetPath="assets/key.glb"
              position={[-1.35, 1.24, 0.28]}
              rotation={[0, 0.8, 0]}
              scale={0.95}
              emissiveColor="#FFAA33"
              emissiveIntensity={0.25}
            />
          )}

          <GlbModel assetPath="assets/tray.glb" position={[1.35, 1.1, 0]} scale={0.85} />
          {KEYS_6_POS.map((k, idx) => {
            const scanning = (frame >= 1599 && frame < 1669) || frame >= 1760;
            const lit = scanning && Math.abs(scanKeyIdx - idx) < 0.75;
            return (
              <GlbModel
                key={`k6-${idx}`}
                assetPath="assets/key.glb"
                position={[1.35 + k.pos[0], k.pos[1], k.pos[2]]}
                rotation={[0, k.rot, 0]}
                scale={0.84}
                emissiveColor={lit ? '#FFAA33' : '#1E1410'}
                emissiveIntensity={lit ? 0.5 : 0}
              />
            );
          })}

          {((frame >= 1599 && frame < 1669) || frame >= 1760) && (
            <VolumetricBeam
              position={[scanKeyX, 4.4, 0.1]}
              radiusTop={0.08}
              radiusBottom={0.55}
              height={3.2}
              color="#FFE08A"
              opacity={0.22}
            />
          )}
        </group>
      )}
    </group>
  );
};

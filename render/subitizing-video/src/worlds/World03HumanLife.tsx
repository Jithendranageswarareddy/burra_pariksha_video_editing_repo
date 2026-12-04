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
  {pos: [-0.34, 1.24, -0.12], rot: 0.25},
  {pos: [0.34, 1.24, 0.16], rot: -0.35},
];

const KEYS_6_POS: {pos: [number, number, number]; rot: number}[] = [
  {pos: [-0.46, 1.24, -0.28], rot: 0.45},
  {pos: [0.04, 1.24, -0.34], rot: -0.9},
  {pos: [0.46, 1.24, -0.18], rot: 1.2},
  {pos: [-0.38, 1.24, 0.24], rot: -0.4},
  {pos: [0.12, 1.24, 0.16], rot: 2.1},
  {pos: [0.48, 1.24, 0.34], rot: -1.4},
];

// Sleek stylized low-poly hand/grabber silhouette swooping in on instant-grab beats
const GrabClawSilhouette: React.FC<{position: [number, number, number]; scale?: number}> = ({
  position,
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    {/* Forearm & wrist cuff */}
    <mesh position={[0, 0.65, -0.45]} rotation={[0.45, 0, 0]} castShadow>
      <cylinderGeometry args={[0.11, 0.14, 1.1, 10]} />
      <meshStandardMaterial color="#12161E" roughness={0.55} metalness={0.35} />
    </mesh>
    {/* Palm */}
    <mesh position={[0, 0.18, -0.05]} rotation={[0.15, 0, 0]} castShadow>
      <boxGeometry args={[0.32, 0.14, 0.38]} />
      <meshStandardMaterial color="#1A202B" roughness={0.55} metalness={0.3} />
    </mesh>
    {/* Curved gripping fingers */}
    {[-0.1, 0, 0.1].map((fx, idx) => (
      <mesh key={idx} position={[fx, 0.04, 0.18]} rotation={[0.65, 0, 0]} castShadow>
        <boxGeometry args={[0.07, 0.24, 0.08]} />
        <meshStandardMaterial color="#252D3A" roughness={0.5} />
      </mesh>
    ))}
  </group>
);

export const World03HumanLife: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();

  const isKeysPhase = frame >= 1519;

  // Swift grabber animation on Beat 16 (3 eggs) & Beat 18 (2 keys grabbed instantly)
  const eggDrop = interpolate(frame, [1314, 1345], [0.45, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const keyGrabT = interpolate(frame, [1525, 1585], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const keyClawY = interpolate(keyGrabT, [0, 0.45, 1], [3.6, 1.38, 2.35]);
  const keyLift = interpolate(keyGrabT, [0.45, 1], [0, 0.65], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Search friction / red delay strobe on 7 eggs & 6 keys
  const isDelay =
    (frame >= 1428 && frame < 1519) || (frame >= 1599 && frame < 1669) || frame >= 1760;
  const delayPulse = isDelay ? 0.5 + 0.5 * Math.sin(frame * 0.44) : 0;

  // Searchlight sweep on 7 eggs (Beat 17) & 6 keys (Beats 19 & 21)
  const scanEggIdx = interpolate(frame, [1434, 1514], [0, 6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanEggX = 1.35 + (EGGS_7_POS[Math.round(scanEggIdx)]?.[0] ?? 0);

  const scanKeyIdx =
    frame >= 1760
      ? interpolate(frame, [1765, 1830], [0, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
      : interpolate(frame, [1605, 1665], [0, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scanKeyX = 1.35 + (KEYS_6_POS[Math.round(scanKeyIdx)]?.pos[0] ?? 0);

  return (
    <group visible={visible}>
      {/* Heavy dark escape-room steel-rimmed walnut table */}
      <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[7.4, 0.2, 4.2]} />
        <meshStandardMaterial color="#1E1510" roughness={0.75} metalness={0.14} />
      </mesh>
      <mesh position={[0, 1.0, 2.12]} receiveShadow>
        <boxGeometry args={[7.5, 0.24, 0.08]} />
        <meshStandardMaterial color="#2C333F" roughness={0.4} metalness={0.7} />
      </mesh>

      {/* Escape room floor & concrete chamber wall behind table */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0D0A09" roughness={0.92} />
      </mesh>
      <mesh position={[0, 3.5, -3.5]} receiveShadow>
        <boxGeometry args={[16, 10, 0.4]} />
        <meshStandardMaterial color="#151314" roughness={0.88} />
      </mesh>

      {/* Escape room emergency red side strobe during deadly search delay beats */}
      {isDelay && (
        <pointLight
          position={[3.4, 3.8, -1.2]}
          color="#EF4444"
          intensity={2.2 + delayPulse * 3.8}
          distance={10}
        />
      )}

      {/* Warm clear escape-window light shaft on LEFT (-1.35 parallel zone) */}
      <pointLight position={[-1.4, 4.2, 1.2]} color="#FFE4A8" intensity={5.2} distance={10} />
      <VolumetricBeam
        position={[-1.6, 6.2, 0.3]}
        rotation={[0, 0, -0.14]}
        radiusTop={0.5}
        radiusBottom={1.9}
        height={5.8}
        color="#FFD68A"
        opacity={0.18}
      />

      {/* Phase 1: Escape Room Eggs (Left: 3 crisp eggs vs Right: 7 delayed eggs) */}
      {!isKeysPhase && (
        <group>
          <GlbModel assetPath="assets/plate.glb" position={[-1.35, 1.1, 0]} scale={0.92} />
          {EGGS_3_POS.map(([ex, ey, ez], idx) => (
            <GlbModel
              key={`e3-${idx}`}
              assetPath="assets/egg.glb"
              position={[-1.35 + ex, ey + eggDrop, ez]}
              scale={0.72}
              emissiveColor="#FF9F2E"
              emissiveIntensity={frame >= 1314 && frame < 1428 ? 0.18 : 0.05}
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
                emissiveColor={lit ? '#FF9F2E' : '#991B1B'}
                emissiveIntensity={lit ? 0.45 : isDelay ? 0.12 + delayPulse * 0.12 : 0}
              />
            );
          })}

          {frame >= 1428 && (
            <VolumetricBeam
              position={[scanEggX, 4.4, 0.1]}
              radiusTop={0.08}
              radiusBottom={0.52}
              height={3.2}
              color="#FFE08A"
              opacity={0.26}
            />
          )}
        </group>
      )}

      {/* Phase 2: Escape Room Keys (Left: 2 keys grabbed swiftly vs Right: 6 tangled keys) */}
      {isKeysPhase && (
        <group>
          <GlbModel assetPath="assets/tray.glb" position={[-1.35, 1.1, 0]} scale={0.85} />
          {KEYS_2_POS.map((k, idx) => (
            <GlbModel
              key={`k2-${idx}`}
              assetPath="assets/key.glb"
              position={[-1.35 + k.pos[0], k.pos[1] + (frame < 1599 ? keyLift : 0), k.pos[2]]}
              rotation={[0, k.rot, 0]}
              scale={0.95}
              emissiveColor="#FFAA33"
              emissiveIntensity={frame < 1599 || (frame >= 1669 && frame < 1760) ? 0.24 : 0.08}
            />
          ))}

          {/* Sleek grabber hand swiftly lifting the 2 keys in Beat 18 */}
          {frame >= 1525 && frame < 1599 && (
            <GrabClawSilhouette position={[-1.35, keyClawY, 0.05]} scale={0.95} />
          )}

          {/* Beat 20 clear 3-key cluster in light shaft */}
          {frame >= 1669 && frame < 1760 && (
            <GlbModel
              assetPath="assets/key.glb"
              position={[-1.35, 1.24, 0.28]}
              rotation={[0, 0.8, 0]}
              scale={0.95}
              emissiveColor="#FFAA33"
              emissiveIntensity={0.28}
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
                emissiveColor={lit ? '#FFAA33' : '#991B1B'}
                emissiveIntensity={lit ? 0.55 : isDelay ? 0.14 + delayPulse * 0.14 : 0}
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
              opacity={0.26}
            />
          )}
        </group>
      )}
    </group>
  );
};

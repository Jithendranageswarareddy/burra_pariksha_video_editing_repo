import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {VolumetricBeam} from '../components/ThreeStage';

const FOUR_ORBS: [number, number][] = [
  [-0.9, 2.25],
  [0.9, 2.25],
  [-0.9, 1.35],
  [0.9, 1.35],
];

const SIX_ORBS_X = [-1.45, -0.87, -0.29, 0.29, 0.87, 1.45];

export const World02BrainBunker: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();

  const isOverload = frame >= 893;

  // Orbs rising smoothly in Beat 8 (637..741)
  const riseProgress = interpolate(frame, [620, 685], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Concentric parallel processing resonance rings in Beat 9..10 (741..893)
  const ringPulse = interpolate(frame, [741, 775], [0.2, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const showParallelRings = frame >= 741 && frame < 893;

  // 5th orb slams down at frame 893 (Beat 11)
  const fifthDropY = interpolate(frame, [893, 916], [7.2, 1.78], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });
  const shockScale = interpolate(frame, [914, 955], [0.2, 4.6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shockOpacity = interpolate(frame, [914, 955], [0.7, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Serial scanning across 6 orbs during Beats 12..14 (981..1233)
  const isScanning = frame >= 981;
  const scanIdx = interpolate(frame, [985, 1152], [0, 5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanX = interpolate(scanIdx, [0, 5], [-1.45, 1.45]);

  return (
    <group visible={visible}>
      {/* Concrete underground bunker floor, ribbed pillars, back wall */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 22]} />
        <meshStandardMaterial color="#10141C" roughness={0.82} metalness={0.18} />
      </mesh>
      <mesh position={[0, 4.5, -5.8]} receiveShadow>
        <boxGeometry args={[16, 10, 0.5]} />
        <meshStandardMaterial color="#141923" roughness={0.9} />
      </mesh>

      {/* Ribbed concrete bunker columns left & right creating corridor depth */}
      {[-3.2, -1.6, 0, 1.6, 3.2].map((zPos, i) => (
        <React.Fragment key={i}>
          <mesh position={[-3.4, 4.5, zPos - 2]} castShadow receiveShadow>
            <boxGeometry args={[0.55, 9, 0.7]} />
            <meshStandardMaterial color="#19202B" roughness={0.86} />
          </mesh>
          <mesh position={[3.4, 4.5, zPos - 2]} castShadow receiveShadow>
            <boxGeometry args={[0.55, 9, 0.7]} />
            <meshStandardMaterial color="#19202B" roughness={0.86} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Central stone emitter plinth */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.2, 2.5, 0.5, 28]} />
        <meshStandardMaterial color="#1C2330" roughness={0.75} metalness={0.2} />
      </mesh>

      {/* Wide golden clarity beam during Beats 7..10 */}
      {!isOverload && (
        <>
          <pointLight position={[0, 3.5, 0.8]} color="#FBBF24" intensity={4.8} distance={10} />
          <VolumetricBeam
            position={[0, 7.8, 0]}
            radiusTop={0.45}
            radiusBottom={2.25}
            height={7.5}
            color="#FBBF24"
            opacity={0.15}
          />
        </>
      )}

      {/* Parallel 4 luminous orbs (Beats 7..10) */}
      {!isOverload &&
        FOUR_ORBS.map(([ox, oy], idx) => {
          const floatY = Math.sin(frame * 0.08 + idx * 1.2) * 0.05;
          const orbY = interpolate(riseProgress, [0, 1], [0.45, oy]) + floatY;
          return (
            <group key={`p-${idx}`} position={[ox, orbY, 0]}>
              <mesh castShadow>
                <sphereGeometry args={[0.28, 18, 16]} />
                <meshStandardMaterial
                  color="#FCD34D"
                  emissive="#FF7A00"
                  emissiveIntensity={0.95}
                  roughness={0.22}
                />
              </mesh>
              {showParallelRings && (
                <mesh rotation={[Math.PI / 2, 0, 0]} scale={ringPulse}>
                  <torusGeometry args={[0.42, 0.025, 8, 24]} />
                  <meshBasicMaterial color="#FDE68A" transparent opacity={0.85} />
                </mesh>
              )}
            </group>
          );
        })}

      {/* 5th orb slam shockwave (Beat 11: frames 893..981) */}
      {isOverload && !isScanning && (
        <group>
          {FOUR_ORBS.map(([ox, oy], idx) => (
            <mesh key={`o4-${idx}`} position={[ox, oy, 0]} castShadow>
              <sphereGeometry args={[0.25, 16, 14]} />
              <meshStandardMaterial
                color="#7F1D1D"
                emissive="#B91C1C"
                emissiveIntensity={0.45}
                roughness={0.5}
              />
            </mesh>
          ))}
          <mesh position={[0, fifthDropY, 0.1]} castShadow>
            <sphereGeometry args={[0.34, 18, 16]} />
            <meshStandardMaterial
              color="#991B1B"
              emissive="#EF4444"
              emissiveIntensity={0.8}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={shockScale}>
            <ringGeometry args={[0.45, 0.56, 28]} />
            <meshBasicMaterial color="#EF4444" transparent opacity={shockOpacity} />
          </mesh>
          <pointLight position={[0, 2.2, 0.5]} color="#EF4444" intensity={4.0} distance={8} />
        </group>
      )}

      {/* Serial counting mode across 6 shadowed orbs with narrow spotlight (Beats 12..14) */}
      {isScanning && (
        <group>
          <group position={[scanX, 5.4, 0.25]}>
            <pointLight position={[0, -2.5, 0.5]} color="#FDE68A" intensity={5.2} distance={5} />
            <VolumetricBeam
              position={[0, 0, 0]}
              radiusTop={0.1}
              radiusBottom={0.58}
              height={4.8}
              color="#FBBF24"
              opacity={0.28}
            />
          </group>
          {SIX_ORBS_X.map((ox, idx) => {
            const dist = Math.abs(scanIdx - idx);
            const active = dist < 0.55;
            return (
              <group key={`s6-${idx}`} position={[ox, 1.72, 0]}>
                <mesh castShadow>
                  <sphereGeometry args={[0.22, 16, 14]} />
                  <meshStandardMaterial
                    color={active ? '#FCD34D' : '#1E2530'}
                    emissive={active ? '#FF7A00' : '#450A0A'}
                    emissiveIntensity={active ? 1.1 : 0.22}
                    roughness={0.38}
                  />
                </mesh>
                {active && (
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[0.28, 0.34, 24]} />
                    <meshBasicMaterial color="#FF7A00" />
                  </mesh>
                )}
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};

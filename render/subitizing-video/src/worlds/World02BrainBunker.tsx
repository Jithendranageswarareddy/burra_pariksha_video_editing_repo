import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {VolumetricBeam} from '../components/ThreeStage';

const FOUR_ORBS: [number, number][] = [
  [-0.88, 2.3],
  [0.88, 2.3],
  [-0.88, 1.4],
  [0.88, 1.4],
];

const SIX_ORBS_X = [-1.45, -0.87, -0.29, 0.29, 0.87, 1.45];

export const World02BrainBunker: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();

  const isOverload = frame >= 893;
  const alarmFlash = isOverload ? 0.5 + 0.5 * Math.sin(frame * 0.48) : 0;

  // 4 AI-locked items rise smoothly in Beat 8
  const riseProgress = interpolate(frame, [620, 685], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Green tactical AI lock reticle animation (Beats 8..10: 637..893)
  const lockRotation = (frame - 637) * 0.035;
  const lockScale = interpolate(frame, [741, 775], [0.2, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.4)),
  });
  const showAiLocks = frame >= 645 && frame < 893;

  // 5th threat slams down at frame 893 triggering overload alarm (Beat 11)
  const fifthDropY = interpolate(frame, [893, 916], [7.4, 1.8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });
  const shockScale = interpolate(frame, [914, 955], [0.2, 4.8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shockOpacity = interpolate(frame, [914, 955], [0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Manual narrow serial scanner across 6 items (Beats 12..14: 981..1233)
  const isScanning = frame >= 981;
  const scanIdx = interpolate(frame, [985, 1152], [0, 5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanX = interpolate(scanIdx, [0, 5], [-1.45, 1.45]);

  return (
    <group visible={visible}>
      {/* Dark tactical cockpit bunker bay floor & bulkhead */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 22]} />
        <meshStandardMaterial color="#0C1118" roughness={0.65} metalness={0.35} />
      </mesh>
      <mesh position={[0, 4.5, -5.8]} receiveShadow>
        <boxGeometry args={[16, 10, 0.5]} />
        <meshStandardMaterial color="#111722" roughness={0.85} metalness={0.25} />
      </mesh>

      {/* Fighter Jet Canopy Framing Struts & Lower Cockpit Dash Sill */}
      <mesh position={[-2.9, 3.8, 3.2]} rotation={[0.15, 0, -0.22]} castShadow>
        <boxGeometry args={[0.26, 7.5, 0.35]} />
        <meshStandardMaterial color="#141B24" roughness={0.45} metalness={0.65} />
      </mesh>
      <mesh position={[2.9, 3.8, 3.2]} rotation={[0.15, 0, 0.22]} castShadow>
        <boxGeometry args={[0.26, 7.5, 0.35]} />
        <meshStandardMaterial color="#141B24" roughness={0.45} metalness={0.65} />
      </mesh>
      <mesh position={[0, 0.35, 3.8]} rotation={[-0.25, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.4, 0.7, 1.4]} />
        <meshStandardMaterial color="#11161F" roughness={0.5} metalness={0.55} />
      </mesh>

      {/* Overhead Cockpit Red Alarm Beacons (flash intensely during 5+ overload) */}
      {[-1.9, 1.9].map((bx, i) => (
        <group key={`beacon-${i}`} position={[bx, 5.2, -1.2]}>
          <mesh>
            <cylinderGeometry args={[0.16, 0.2, 0.28, 12]} />
            <meshStandardMaterial
              color={isOverload ? '#EF4444' : '#065F46'}
              emissive={isOverload ? '#EF4444' : '#10B981'}
              emissiveIntensity={isOverload ? 0.5 + alarmFlash * 1.4 : 0.4}
            />
          </mesh>
          {isOverload && (
            <pointLight
              position={[0, -0.4, 0]}
              color="#EF4444"
              intensity={2.5 + alarmFlash * 4.5}
              distance={9}
            />
          )}
        </group>
      ))}

      {/* Concrete/steel bunker ribs along depth */}
      {[-3.2, -1.6, 0, 1.6].map((zPos, i) => (
        <React.Fragment key={i}>
          <mesh position={[-3.6, 4.5, zPos - 2]} castShadow receiveShadow>
            <boxGeometry args={[0.55, 9, 0.7]} />
            <meshStandardMaterial color="#18202B" roughness={0.78} metalness={0.3} />
          </mesh>
          <mesh position={[3.6, 4.5, zPos - 2]} castShadow receiveShadow>
            <boxGeometry args={[0.55, 9, 0.7]} />
            <meshStandardMaterial color="#18202B" roughness={0.78} metalness={0.3} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Central tactical radar projector plinth */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.25, 2.55, 0.5, 28]} />
        <meshStandardMaterial color="#171E2A" roughness={0.65} metalness={0.4} />
      </mesh>

      {/* Wide emerald-cyan AI clarity beam during Beats 7..10 */}
      {!isOverload && (
        <>
          <pointLight position={[0, 3.6, 0.8]} color="#10B981" intensity={5.2} distance={10} />
          <VolumetricBeam
            position={[0, 7.8, 0]}
            radiusTop={0.48}
            radiusBottom={2.3}
            height={7.5}
            color="#10B981"
            opacity={0.17}
          />
        </>
      )}

      {/* Parallel 4 Targets with Rotating Green AI Lock Reticles (Beats 7..10) */}
      {!isOverload &&
        FOUR_ORBS.map(([ox, oy], idx) => {
          const floatY = Math.sin(frame * 0.08 + idx * 1.2) * 0.04;
          const orbY = interpolate(riseProgress, [0, 1], [0.45, oy]) + floatY;
          return (
            <group key={`p-${idx}`} position={[ox, orbY, 0]}>
              <mesh castShadow>
                <sphereGeometry args={[0.25, 18, 16]} />
                <meshStandardMaterial
                  color="#A7F3D0"
                  emissive="#10B981"
                  emissiveIntensity={0.85}
                  roughness={0.22}
                  metalness={0.3}
                />
              </mesh>
              {showAiLocks && (
                <>
                  {/* 3D Green AI Lock Reticle Outer Ring */}
                  <mesh rotation={[0, 0, lockRotation + idx * 0.4]} scale={lockScale}>
                    <ringGeometry args={[0.36, 0.42, 4]} />
                    <meshBasicMaterial color="#10B981" transparent opacity={0.92} />
                  </mesh>
                  {/* Concentric Target Lock Halo */}
                  <mesh rotation={[Math.PI / 2, 0, 0]} scale={lockScale}>
                    <torusGeometry args={[0.42, 0.022, 8, 24]} />
                    <meshBasicMaterial color="#34D399" transparent opacity={0.8} />
                  </mesh>
                </>
              )}
            </group>
          );
        })}

      {/* 5th Threat Overload Slam + Red Shockwave (Beat 11: 893..981) */}
      {isOverload && !isScanning && (
        <group>
          {FOUR_ORBS.map(([ox, oy], idx) => (
            <mesh key={`o4-${idx}`} position={[ox, oy, 0]} castShadow>
              <sphereGeometry args={[0.25, 16, 14]} />
              <meshStandardMaterial
                color="#7F1D1D"
                emissive="#EF4444"
                emissiveIntensity={0.45 + alarmFlash * 0.35}
                roughness={0.45}
              />
            </mesh>
          ))}
          <mesh position={[0, fifthDropY, 0.1]} castShadow>
            <sphereGeometry args={[0.36, 18, 16]} />
            <meshStandardMaterial
              color="#991B1B"
              emissive="#EF4444"
              emissiveIntensity={0.95}
              roughness={0.32}
            />
          </mesh>
          <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={shockScale}>
            <ringGeometry args={[0.45, 0.58, 28]} />
            <meshBasicMaterial color="#EF4444" transparent opacity={shockOpacity} />
          </mesh>
        </group>
      )}

      {/* Manual Serial Scanning Across 6 Threats Under Narrow Beam (Beats 12..14) */}
      {isScanning && (
        <group>
          <group position={[scanX, 5.4, 0.25]}>
            <pointLight position={[0, -2.5, 0.5]} color="#FDE68A" intensity={5.6} distance={5} />
            <VolumetricBeam
              position={[0, 0, 0]}
              radiusTop={0.1}
              radiusBottom={0.58}
              height={4.8}
              color="#FBBF24"
              opacity={0.30}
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
                    emissive={active ? '#FF7A00' : '#991B1B'}
                    emissiveIntensity={active ? 1.15 : 0.22 + alarmFlash * 0.18}
                    roughness={0.38}
                  />
                </mesh>
                {active && (
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[0.28, 0.35, 24]} />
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

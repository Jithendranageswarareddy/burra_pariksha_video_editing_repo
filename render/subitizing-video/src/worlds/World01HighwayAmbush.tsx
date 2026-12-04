import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {GlbModel} from '../components/GlbModel';
import {VolumetricBeam} from '../components/ThreeStage';

const THREE_BIRD_X = [-1.08, 0, 1.08];
const EIGHT_BIRD_X = [-1.82, -1.3, -0.78, -0.26, 0.26, 0.78, 1.3, 1.82];

function makeCatenary(yMid: number, sag: number, z: number): THREE.TubeGeometry {
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-3.3, yMid + sag, z),
    new THREE.Vector3(0, yMid, z),
    new THREE.Vector3(3.3, yMid + sag, z),
  );
  return new THREE.TubeGeometry(curve, 36, 0.024, 6, false);
}

export const World01HighwayAmbush: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();

  const upperWireGeo = useMemo(() => makeCatenary(5.45, 0.34, 0), []);
  const lowerWireGeo = useMemo(() => makeCatenary(4.15, 0.38, 0.2), []);

  // 3 safe target crows drop smoothly in unison
  const birds3Y = interpolate(frame, [82, 98], [7.2, 5.46], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const birds3Scale = interpolate(frame, [80, 92], [0.01, 0.72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.2)),
  });

  // 8 predator ambush on lower wire starting frame 170
  const showLowerSwarm = frame >= 170;
  const isRedAlert = (frame >= 170 && frame < 363) || frame >= 459;
  const alertPulse = isRedAlert ? 0.5 + 0.5 * Math.sin(frame * 0.45) : 0;

  // Hunting flashlight scan in Beat 4 (266..363)
  const scanNorm = interpolate(frame, [266, 363], [0, 7], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanX = interpolate(scanNorm, [0, 7], [-1.82, 1.82]);
  const isScanning = frame >= 266 && frame < 363;

  // Blinding twin oncoming vehicle headlights blasting down highway
  const carZ = interpolate(frame, [0, 260], [-20, -2.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const grassSway = Math.sin(frame * 0.065) * 0.1;

  return (
    <group visible={visible}>
      {/* Night storm highway backdrop + emergency crimson glow on ambush beats */}
      <mesh position={[0, 4.8, -14]}>
        <planeGeometry args={[28, 12]} />
        <meshBasicMaterial color={isRedAlert ? '#2D1418' : '#1E2D42'} />
      </mesh>
      {isRedAlert && (
        <pointLight
          position={[0, 4.4, -2.2]}
          color="#EF4444"
          intensity={3.5 + alertPulse * 5.0}
          distance={14}
        />
      )}

      {/* Wet dark highway asphalt & center dashes */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]} receiveShadow>
        <planeGeometry args={[18, 52]} />
        <meshStandardMaterial color="#0D1118" roughness={0.42} metalness={0.28} />
      </mesh>
      {[-16, -12, -8, -4, 0, 4].map((zPos, idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, zPos]}>
          <planeGeometry args={[0.16, 1.8]} />
          <meshBasicMaterial color="#B59B62" transparent opacity={0.68} />
        </mesh>
      ))}

      {/* Blinding Twin Headlight Cones rushing toward foreground */}
      <group position={[0.95, 0.62, carZ]}>
        <mesh position={[-0.48, 0, 0]}>
          <sphereGeometry args={[0.18, 12, 10]} />
          <meshBasicMaterial color="#FFFBEB" />
        </mesh>
        <mesh position={[0.48, 0, 0]}>
          <sphereGeometry args={[0.18, 12, 10]} />
          <meshBasicMaterial color="#FFFBEB" />
        </mesh>
        <pointLight color="#FEF08A" intensity={7.5} distance={18} decay={1.6} />
        <VolumetricBeam
          position={[-0.48, 0, 0.25]}
          rotation={[-Math.PI / 2.08, 0, 0]}
          radiusTop={0.18}
          radiusBottom={1.85}
          height={10.5}
          color="#FEF08A"
          opacity={0.22}
        />
        <VolumetricBeam
          position={[0.48, 0, 0.25]}
          rotation={[-Math.PI / 2.08, 0, 0]}
          radiusTop={0.18}
          radiusBottom={1.85}
          height={10.5}
          color="#FEF08A"
          opacity={0.22}
        />
      </group>

      {/* Utility poles framing left & right */}
      <GlbModel assetPath="assets/pole.glb" position={[-3.3, 0, 0]} scale={[0.92, 0.85, 0.92]} />
      <GlbModel assetPath="assets/pole.glb" position={[3.3, 0, 0]} scale={[0.92, 0.85, 0.92]} />

      {/* Catenary wires */}
      <mesh geometry={upperWireGeo}>
        <meshStandardMaterial color="#181F28" metalness={0.5} roughness={0.6} />
      </mesh>
      <mesh geometry={lowerWireGeo}>
        <meshStandardMaterial color="#141A22" metalness={0.5} roughness={0.65} />
      </mesh>

      {/* Wide emerald-gold safety shaft lighting the 3 safe targets (Beats 2 & 5) */}
      <VolumetricBeam
        position={[0, 8.8, 0.1]}
        radiusTop={0.48}
        radiusBottom={2.6}
        height={6.2}
        color={frame >= 86 && frame < 170 ? '#FBBF24' : '#FFAA33'}
        opacity={frame < 170 || (frame >= 363 && frame < 459) ? 0.20 : 0.04}
      />

      {/* 3 safe targets with subtle emerald-amber clarity rings around perches */}
      {THREE_BIRD_X.map((bx, idx) => {
        const ySag = 0.025 * bx * bx;
        const bob = Math.sin(frame * 0.09 + idx * 1.4) * 0.03;
        return (
          <group key={`b3-${idx}`} position={[bx, birds3Y + ySag + bob, 0]}>
            <GlbModel
              assetPath="assets/bird.glb"
              rotation={[0, idx === 2 ? Math.PI - 0.35 : 0.35, 0]}
              scale={birds3Scale}
              emissiveColor="#10B981"
              emissiveIntensity={frame >= 86 && frame < 170 ? 0.22 : 0.12}
            />
          </group>
        );
      })}

      {/* Narrow anxious hunting beam scanning predators 1->8 in Beat 4 */}
      {isScanning && (
        <group position={[scanX, 6.8, 0.35]}>
          <pointLight color="#FFE4A0" intensity={5.8} distance={5} />
          <VolumetricBeam
            position={[0, 0, 0]}
            radiusTop={0.1}
            radiusBottom={0.58}
            height={3.6}
            color="#FFE08A"
            opacity={0.32}
          />
        </group>
      )}

      {/* 8 swarming predator silhouettes with pulsing crimson threat rim */}
      {showLowerSwarm &&
        EIGHT_BIRD_X.map((bx, idx) => {
          const dropFrame = 170 + idx * 7;
          const yOffset = interpolate(frame, [dropFrame, dropFrame + 14], [2.4, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          const sc = interpolate(frame, [dropFrame, dropFrame + 8], [0.01, 0.50], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const ySag = 0.028 * bx * bx;
          const zShift = idx % 2 === 0 ? 0.16 : 0.26;
          const litByBeam = isScanning && Math.abs(scanNorm - idx) < 0.65;
          return (
            <GlbModel
              key={`b8-${idx}`}
              assetPath="assets/bird.glb"
              position={[bx, 4.15 + ySag + yOffset, zShift]}
              rotation={[0, idx % 2 === 0 ? 0.45 : Math.PI - 0.45, 0]}
              scale={sc}
              emissiveColor={litByBeam ? '#FBBF24' : '#EF4444'}
              emissiveIntensity={litByBeam ? 0.62 : 0.16 + alertPulse * 0.22}
            />
          );
        })}

      {/* Foreground roadside silhouette grass blades framing camera */}
      <GlbModel
        assetPath="assets/grass_tuft.glb"
        position={[-1.4, 0.0, 7.6]}
        rotation={[0.08, 0.2, grassSway]}
        scale={1.45}
      />
      <GlbModel
        assetPath="assets/grass_tuft.glb"
        position={[1.45, 0.0, 7.8]}
        rotation={[0.05, -0.3, -grassSway]}
        scale={1.35}
      />
    </group>
  );
};

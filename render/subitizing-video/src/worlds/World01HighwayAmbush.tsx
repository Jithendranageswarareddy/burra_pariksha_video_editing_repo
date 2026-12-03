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

  // 3 birds drop onto upper wire cleanly in unison right around frame 88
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

  // 8 dark birds swarm onto lower wire starting at frame 170
  const showLowerSwarm = frame >= 170;

  // Flashlight sweep in Beat 4 (frames 266..363) scanning birds 1 -> 8
  const scanNorm = interpolate(frame, [266, 363], [0, 7], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanX = interpolate(scanNorm, [0, 7], [-1.82, 1.82]);
  const isScanning = frame >= 266 && frame < 363;

  // Approaching car headlight sweep in fog along Z axis
  const carZ = interpolate(frame, [0, 260], [-22, -4.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const grassSway = Math.sin(frame * 0.055) * 0.08;

  return (
    <group visible={visible}>
      {/* Moody dusk twilight sky glow behind wires so dark crow silhouettes stand out sharply */}
      <mesh position={[0, 4.8, -14]}>
        <planeGeometry args={[28, 11]} />
        <meshBasicMaterial color={frame >= 170 && frame < 363 ? '#2B1F23' : '#263447'} />
      </mesh>

      {/* Wet asphalt twilight highway & painted broken center stripe */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]} receiveShadow>
        <planeGeometry args={[18, 52]} />
        <meshStandardMaterial color="#12161E" roughness={0.55} metalness={0.18} />
      </mesh>
      {[-16, -12, -8, -4, 0, 4].map((zPos, idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, zPos]}>
          <planeGeometry args={[0.16, 1.8]} />
          <meshBasicMaterial color="#9C8558" transparent opacity={0.62} />
        </mesh>
      ))}

      {/* Approaching vehicle silhouettes & warm volumetric headlights in distance */}
      <group position={[1.05, 0.55, carZ]}>
        <mesh position={[-0.42, 0, 0]}>
          <sphereGeometry args={[0.14, 10, 10]} />
          <meshBasicMaterial color="#FFF3C4" />
        </mesh>
        <mesh position={[0.42, 0, 0]}>
          <sphereGeometry args={[0.14, 10, 10]} />
          <meshBasicMaterial color="#FFF3C4" />
        </mesh>
        <pointLight color="#FBBF24" intensity={4.5} distance={14} decay={1.7} />
        <VolumetricBeam
          position={[-0.42, 0, 0.2]}
          rotation={[-Math.PI / 2.1, 0, 0]}
          radiusTop={0.14}
          radiusBottom={1.25}
          height={8}
          color="#FBBF24"
          opacity={0.14}
        />
        <VolumetricBeam
          position={[0.42, 0, 0.2]}
          rotation={[-Math.PI / 2.1, 0, 0]}
          radiusTop={0.14}
          radiusBottom={1.25}
          height={8}
          color="#FBBF24"
          opacity={0.14}
        />
      </group>

      {/* Utility poles framing left & right edges */}
      <GlbModel assetPath="assets/pole.glb" position={[-3.3, 0, 0]} scale={[0.92, 0.85, 0.92]} />
      <GlbModel assetPath="assets/pole.glb" position={[3.3, 0, 0]} scale={[0.92, 0.85, 0.92]} />

      {/* Catenary power wires */}
      <mesh geometry={upperWireGeo}>
        <meshStandardMaterial color="#181F28" metalness={0.5} roughness={0.6} />
      </mesh>
      <mesh geometry={lowerWireGeo}>
        <meshStandardMaterial color="#141A22" metalness={0.5} roughness={0.65} />
      </mesh>

      {/* Wide golden clarity beam on upper 3 birds (Beats 2 & 5) */}
      <VolumetricBeam
        position={[0, 8.8, 0.1]}
        radiusTop={0.45}
        radiusBottom={2.6}
        height={6.2}
        color="#FFAA33"
        opacity={frame < 170 || (frame >= 363 && frame < 459) ? 0.18 : 0.04}
      />

      {/* 3 crisp sunlit crows on upper wire */}
      {THREE_BIRD_X.map((bx, idx) => {
        const ySag = 0.025 * bx * bx;
        const bob = Math.sin(frame * 0.09 + idx * 1.4) * 0.03;
        return (
          <GlbModel
            key={`b3-${idx}`}
            assetPath="assets/bird.glb"
            position={[bx, birds3Y + ySag + bob, 0]}
            rotation={[0, idx === 2 ? Math.PI - 0.35 : 0.35, 0]}
            scale={birds3Scale}
            emissiveColor="#FF9F2E"
            emissiveIntensity={frame >= 363 && frame < 459 ? 0.25 : 0.12}
          />
        );
      })}

      {/* Narrow hunting flashlight cone in Beat 4 */}
      {isScanning && (
        <group position={[scanX, 6.8, 0.35]}>
          <pointLight color="#FFE4A0" intensity={5.2} distance={5} />
          <VolumetricBeam
            position={[0, 0, 0]}
            radiusTop={0.1}
            radiusBottom={0.6}
            height={3.6}
            color="#FFE08A"
            opacity={0.28}
          />
        </group>
      )}

      {/* 8 distinct dark crow silhouettes on lower wire */}
      {showLowerSwarm &&
        EIGHT_BIRD_X.map((bx, idx) => {
          const dropFrame = 170 + idx * 7;
          const yOffset = interpolate(frame, [dropFrame, dropFrame + 14], [2.2, 0], {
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
              emissiveColor={litByBeam ? '#FBBF24' : '#DC2626'}
              emissiveIntensity={litByBeam ? 0.55 : 0.12}
            />
          );
        })}

      {/* Foreground roadside silhouette grass reeds framing camera edges */}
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

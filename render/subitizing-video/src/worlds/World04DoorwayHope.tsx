import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {GlbModel} from '../components/GlbModel';
import {VolumetricBeam} from '../components/ThreeStage';

// 5 distinct sculptural objects resting flush on the stone pedestal top (y = 1.73)
const CHALLENGE_5_POS: [number, number, number][] = [
  [-1.02, 1.73, 0.18],
  [-0.51, 1.73, -0.18],
  [0.0, 1.73, 0.22],
  [0.51, 1.73, -0.18],
  [1.02, 1.73, 0.18],
];

export const World04DoorwayHope: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();

  const doorwayGlow = interpolate(frame, [1836, 2120], [1.0, 2.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group visible={visible}>
      {/* Dark brutalist concrete chamber floor & enclosure walls */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[22, 24]} />
        <meshStandardMaterial color="#101216" roughness={0.85} />
      </mesh>
      {/* Left & right chamber walls framing doorway aperture */}
      <mesh position={[-5.6, 4.5, -4.0]} receiveShadow>
        <boxGeometry args={[7.8, 10, 0.6]} />
        <meshStandardMaterial color="#14171D" roughness={0.9} />
      </mesh>
      <mesh position={[5.6, 4.5, -4.0]} receiveShadow>
        <boxGeometry args={[7.8, 10, 0.6]} />
        <meshStandardMaterial color="#14171D" roughness={0.9} />
      </mesh>
      <mesh position={[0, 7.6, -4.0]} receiveShadow>
        <boxGeometry args={[4.0, 4.2, 0.6]} />
        <meshStandardMaterial color="#14171D" roughness={0.9} />
      </mesh>

      {/* Open concrete doorway frame pouring white-gold light forward */}
      <GlbModel assetPath="assets/doorway_frame.glb" position={[0, 0, -3.8]} scale={1.0} />

      {/* Blazing hope light backdrop inside doorway opening */}
      <mesh position={[0, 2.8, -4.4]}>
        <planeGeometry args={[3.4, 5.4]} />
        <meshBasicMaterial color="#FFF6DF" />
      </mesh>

      {/* Strong warm light pouring from doorway toward pedestal & camera */}
      <pointLight position={[0, 3.2, -3.2]} color="#FFF3D1" intensity={6.5 * doorwayGlow} distance={18} />
      <VolumetricBeam
        position={[0, 4.2, -3.5]}
        rotation={[-Math.PI / 2.35, 0, 0]}
        radiusTop={1.25}
        radiusBottom={3.4}
        height={10.5}
        color="#FFEAB8"
        opacity={0.18}
      />

      {/* Foreground brutalist stone pedestal with the 5 silhouetted challenge objects */}
      <GlbModel assetPath="assets/pedestal.glb" position={[0, 0, 0]} scale={1.0} />
      {CHALLENGE_5_POS.map(([ox, oy, oz], idx) => (
        <GlbModel
          key={`c5-${idx}`}
          assetPath="assets/egg.glb"
          position={[ox, oy, oz]}
          scale={0.72}
          emissiveColor="#FF9F2E"
          emissiveIntensity={frame >= 1836 && frame < 2027 ? 0.32 : 0.12}
        />
      ))}
    </group>
  );
};

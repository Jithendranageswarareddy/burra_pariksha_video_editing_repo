import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {AnimatedGlbActor} from '../components/AnimatedGlbActor';
import {GlbModel} from '../components/GlbModel';
import {HdriLighting, PbrPlane} from '../components/PbrEnvironment';
import {VolumetricBeam} from '../components/ThreeStage';

const THREE_BIRD_X = [-1.15, 0, 1.15];
const EIGHT_BIRD_X = [-1.85, -1.32, -0.79, -0.26, 0.26, 0.79, 1.32, 1.85];

function makeCatenary(yMid: number, sag: number, z: number): THREE.TubeGeometry {
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-4.2, yMid + sag, z),
    new THREE.Vector3(0, yMid, z),
    new THREE.Vector3(4.2, yMid + sag, z),
  );
  return new THREE.TubeGeometry(curve, 32, 0.025, 6, false);
}

export const World01HighwayAmbush: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();
  const upperWireGeo = useMemo(() => makeCatenary(5.45, 0.36, 0), []);
  const lowerWireGeo = useMemo(() => makeCatenary(4.15, 0.4, 0.25), []);

  const birds3Y = interpolate(frame, [82, 98], [7.2, 5.45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const showLowerSwarm = frame >= 170;
  const isRedAlert = (frame >= 170 && frame < 363) || frame >= 459;
  const alertPulse = isRedAlert ? 0.5 + 0.5 * Math.sin(frame * 0.42) : 0;

  const scanNorm = interpolate(frame, [266, 363], [0, 7], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanX = interpolate(scanNorm, [0, 7], [-1.85, 1.85]);
  const isScanning = frame >= 266 && frame < 363;

  const carZ = interpolate(frame, [0, 260], [-18, -3.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group visible={visible}>
      {visible && <HdriLighting hdrPath="project_assets/hdris/birbeck_street_underpass_1k.hdr" intensity={0.7} />}

      {/* Real PBR Wet Asphalt Road (albedo + normal + roughness) */}
      <PbrPlane
        textureDir="project_assets/textures/asphalt_04"
        size={[18, 48]}
        repeat={[6, 16]}
        position={[0, 0, -6]}
        tint="#707885"
        metalness={0.22}
      />

      {/* Real PBR Highway Concrete Road Barriers framing left & right shoulders */}
      {[-8, -3, 2].map((bz, i) => (
        <React.Fragment key={`bar-${i}`}>
          <GlbModel
            assetPath="project_assets/models/concrete_road_barrier.gltf"
            position={[-2.9, 0, bz]}
            rotation={[0, Math.PI / 2, 0]}
            scale={1.0}
          />
          <GlbModel
            assetPath="project_assets/models/concrete_road_barrier.gltf"
            position={[2.9, 0, bz]}
            rotation={[0, Math.PI / 2, 0]}
            scale={1.0}
          />
        </React.Fragment>
      ))}

      {/* Real Covered Car GLTF with twin blinding volumetric headlight cones */}
      <group position={[0.9, 0, carZ]}>
        <GlbModel
          assetPath="project_assets/models/covered_car.gltf"
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
          scale={1.0}
        />
        <pointLight position={[0, 0.85, 2.2]} color="#FEF08A" intensity={6.5} distance={16} />
        <VolumetricBeam
          position={[-0.55, 0.72, 2.1]}
          rotation={[-Math.PI / 2.08, 0, 0]}
          radiusTop={0.16}
          radiusBottom={1.65}
          height={9.5}
          color="#FEF08A"
          opacity={0.2}
        />
        <VolumetricBeam
          position={[0.55, 0.72, 2.1]}
          rotation={[-Math.PI / 2.08, 0, 0]}
          radiusTop={0.16}
          radiusBottom={1.65}
          height={9.5}
          color="#FEF08A"
          opacity={0.2}
        />
      </group>

      {/* Overhead Hanging Industrial Lamp & Wide Golden Safety Light Shaft */}
      <GlbModel
        assetPath="project_assets/models/hanging_industrial_lamp.gltf"
        position={[0, 8.6, 0]}
        scale={2.2}
      />
      <VolumetricBeam
        position={[0, 8.3, 0]}
        radiusTop={0.45}
        radiusBottom={2.6}
        height={6.2}
        color="#FFAA33"
        opacity={frame < 170 || (frame >= 363 && frame < 459) ? 0.2 : 0.05}
      />

      {/* Lone civilian traveler by shoulder looking up at power lines */}
      <AnimatedGlbActor
        assetPath="project_assets/models/CesiumMan.glb"
        position={[-1.95, 0, 3.8]}
        rotation={[0, 2.75, 0]}
        scale={0.95}
        tintColor="#4A5568"
        speed={0.12}
      />

      {/* Catenary power wires */}
      <mesh geometry={upperWireGeo}>
        <meshStandardMaterial color="#1E2530" metalness={0.6} roughness={0.5} />
      </mesh>
      <mesh geometry={lowerWireGeo}>
        <meshStandardMaterial color="#171D26" metalness={0.6} roughness={0.55} />
      </mesh>

      {/* 3 Real Rigged Stork.glb birds on upper wire (parallel instant clarity) */}
      {THREE_BIRD_X.map((bx, idx) => (
        <AnimatedGlbActor
          key={`b3-${idx}`}
          assetPath="project_assets/models/Stork.glb"
          position={[bx, birds3Y + 0.02 * bx * bx, 0]}
          rotation={[0, idx === 2 ? -Math.PI * 0.45 : Math.PI * 0.45, 0]}
          scale={0.011}
          tintColor="#E6B87A"
          clipOffsetSec={idx * 0.35}
          speed={0.25}
        />
      ))}

      {/* Narrow hunting torch cone scanning the 8 birds in Beat 4 */}
      {isScanning && (
        <group position={[scanX, 6.8, 0.35]}>
          <pointLight color="#FFE4A0" intensity={5.6} distance={5} />
          <VolumetricBeam
            position={[0, 0, 0]}
            radiusTop={0.1}
            radiusBottom={0.55}
            height={3.6}
            color="#FFE08A"
            opacity={0.3}
          />
        </group>
      )}

      {/* 8 Real Stork.glb predators swarming lower wire with pulsing crimson backlight */}
      {isRedAlert && (
        <pointLight
          position={[0, 4.3, -1.8]}
          color="#EF4444"
          intensity={3.5 + alertPulse * 4.5}
          distance={12}
        />
      )}
      {showLowerSwarm &&
        EIGHT_BIRD_X.map((bx, idx) => {
          const dropFrame = 170 + idx * 7;
          const yOff = interpolate(frame, [dropFrame, dropFrame + 14], [2.2, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          const lit = isScanning && Math.abs(scanNorm - idx) < 0.65;
          return (
            <AnimatedGlbActor
              key={`b8-${idx}`}
              assetPath="project_assets/models/Stork.glb"
              position={[bx, 4.15 + 0.025 * bx * bx + yOff, idx % 2 === 0 ? 0.2 : 0.3]}
              rotation={[0, idx % 2 === 0 ? Math.PI * 0.42 : -Math.PI * 0.42, 0]}
              scale={0.0082}
              tintColor={lit ? '#FBBF24' : '#7F1D1D'}
              clipOffsetSec={idx * 0.28}
              speed={0.65}
            />
          );
        })}
    </group>
  );
};

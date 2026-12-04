import React, {useMemo} from 'react';
import * as THREE from 'three';
import {interpolate, useCurrentFrame} from 'remotion';
import {AnimatedGlbActor} from '../components/AnimatedGlbActor';
import {GlbModel} from '../components/GlbModel';
import {HdriLighting, PbrBox, PbrPlane} from '../components/PbrEnvironment';
import {VolumetricBeam} from '../components/ThreeStage';

const THREE_BIRD_X = [-1.2, 0, 1.2];
const EIGHT_BIRD_X = [-1.96, -1.4, -0.84, -0.28, 0.28, 0.84, 1.4, 1.96];

function makeCatenary(yMid: number, sag: number, z: number): THREE.TubeGeometry {
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-3.6, yMid + sag, z),
    new THREE.Vector3(0, yMid, z),
    new THREE.Vector3(3.6, yMid + sag, z),
  );
  return new THREE.TubeGeometry(curve, 32, 0.025, 6, false);
}

export const World01HighwayAmbush: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  const upperWireGeo = useMemo(() => makeCatenary(5.45, 0.35, 0), []);
  const lowerWireGeo = useMemo(() => makeCatenary(4.0, 0.38, 0.25), []);

  // Counting clarity:
  // - Shot 1 (t < 2.867s): clean highway + power lines (narrator: "Highway meedha velthunnappudu power lines choodandi.")
  // - Shot 2 (2.867..5.667s) & Shot 5 (12.1..15.3s): show ONLY the 3 perched birds on upper wire
  // - Shot 3-4 (5.667..12.1s) & Shot 6 (15.3..18.167s): show ONLY the 8 perched birds on lower wire
  const showThreeMode = (t >= 2.867 && t < 5.667) || (t >= 12.1 && t < 15.3);
  const showEightMode = (t >= 5.667 && t < 12.1) || t >= 15.3;

  const isRedAlert = (frame >= 170 && frame < 363) || frame >= 459;
  const alertPulse = isRedAlert ? 0.5 + 0.5 * Math.sin(frame * 0.42) : 0;

  const scanNorm = interpolate(frame, [266, 363], [0, 7], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanX = interpolate(scanNorm, [0, 7], [-1.96, 1.96]);
  const isScanning = frame >= 266 && frame < 363;

  const carZ = interpolate(frame, [0, 260], [-18, -3.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group visible={visible}>
      {visible && <HdriLighting hdrPath="project_assets/hdris/birbeck_street_underpass_1k.hdr" intensity={0.78} />}

      {/* Real PBR Wet Asphalt Road (albedo + normal + roughness) + Crisp Highway Lane Markings */}
      <PbrPlane
        textureDir="project_assets/textures/asphalt_04"
        size={[18, 48]}
        repeat={[6, 16]}
        position={[0, 0, -6]}
        tint="#9CA6B4"
        metalness={0.2}
      />
      {[-16, -12, -8, -4, 0, 4, 8].map((zPos, idx) => (
        <mesh key={`lane-${idx}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, zPos]}>
          <planeGeometry args={[0.18, 1.9]} />
          <meshStandardMaterial color="#D6D3CB" roughness={0.75} />
        </mesh>
      ))}
      {/* Solid road edge lines */}
      {[-2.35, 2.35].map((lx, idx) => (
        <mesh key={`edge-${idx}`} rotation={[-Math.PI / 2, 0, 0]} position={[lx, 0.015, -4]}>
          <planeGeometry args={[0.1, 32]} />
          <meshStandardMaterial color="#B8B2A2" roughness={0.8} />
        </mesh>
      ))}

      {/* Real PBR Power Poles with Crossarms carrying the upper & lower wires */}
      {[-3.6, 3.6].map((px, idx) => (
        <group key={`ppole-${idx}`} position={[px, 0, 0.1]}>
          <PbrBox
            textureDir="project_assets/textures/dark_wood"
            args={[0.28, 7.2, 0.28]}
            repeat={[1, 4]}
            position={[0, 3.6, 0]}
            tint="#6A5644"
          />
          <PbrBox
            textureDir="project_assets/textures/dark_wood"
            args={[1.4, 0.14, 0.16]}
            repeat={[2, 1]}
            position={[0, 5.75, 0]}
            tint="#6A5644"
          />
          <PbrBox
            textureDir="project_assets/textures/dark_wood"
            args={[1.2, 0.12, 0.14]}
            repeat={[2, 1]}
            position={[0, 4.35, 0.15]}
            tint="#6A5644"
          />
        </group>
      ))}

      {/* Dedicated Streetlight Mast + Arm mounting the hanging lamp (ZERO floating lamp) */}
      <group position={[0, 0, -0.7]}>
        <PbrBox
          textureDir="project_assets/textures/concrete_wall_008"
          args={[0.24, 8.9, 0.24]}
          repeat={[1, 5]}
          position={[-2.6, 4.45, 0]}
          tint="#4E5866"
        />
        <PbrBox
          textureDir="project_assets/textures/concrete_wall_008"
          args={[2.8, 0.16, 0.16]}
          repeat={[2, 1]}
          position={[-1.3, 8.8, 0]}
          tint="#4E5866"
        />
        <GlbModel
          assetPath="project_assets/models/hanging_industrial_lamp.gltf"
          position={[0, 8.75, 0]}
          scale={1.85}
        />
      </group>

      {/* Soft layered volumetric shaft from the mounted streetlamp */}
      <VolumetricBeam
        position={[0, 8.1, -0.45]}
        radiusBottom={2.6}
        height={6.6}
        color="#FFAA33"
        opacity={showThreeMode ? 0.22 : 0.06}
      />

      {/* Concrete road barriers along highway shoulders */}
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

      {/* Approaching vehicle with soft volumetric headlight shafts */}
      <group position={[0.95, 0, carZ]}>
        <GlbModel assetPath="project_assets/models/covered_car.gltf" scale={1.0} />
        <pointLight position={[0, 0.85, 2.2]} color="#FEF08A" intensity={7.0} distance={18} />
        <VolumetricBeam
          position={[-0.55, 0.72, 2.1]}
          rotation={[-Math.PI / 2.08, 0, 0]}
          radiusBottom={1.6}
          height={9.0}
          color="#FEF08A"
          opacity={0.18}
        />
        <VolumetricBeam
          position={[0.55, 0.72, 2.1]}
          rotation={[-Math.PI / 2.08, 0, 0]}
          radiusBottom={1.6}
          height={9.0}
          color="#FEF08A"
          opacity={0.18}
        />
      </group>

      {/* Lone civilian traveler by shoulder */}
      <AnimatedGlbActor
        assetPath="project_assets/models/CesiumMan.glb"
        position={[-1.9, 0, 3.6]}
        rotation={[0, 2.75, 0]}
        scale={0.95}
        tintColor="#556070"
        speed={0.12}
      />

      {/* Power Wires */}
      <mesh geometry={upperWireGeo}>
        <meshStandardMaterial color="#1E2530" metalness={0.6} roughness={0.5} />
      </mesh>
      <mesh geometry={lowerWireGeo}>
        <meshStandardMaterial color="#171D26" metalness={0.6} roughness={0.55} />
      </mesh>

      {/* 3 Perched CC0 Barn Owls on Upper Wire (No flying loop, evenly spaced, stand clipped cleanly below claws) */}
      {showThreeMode &&
        THREE_BIRD_X.map((bx, idx) => (
          <GlbModel
            key={`b3-${idx}`}
            assetPath="project_assets/models/barn_owl.glb"
            position={[bx, 5.45 + 0.025 * bx * bx + 0.31, 0]}
            rotation={[0, idx === 2 ? -0.35 : 0.35, 0]}
            scale={0.48}
            emissiveColor="#FF9F2E"
            emissiveIntensity={0.14}
            clipBelowY={5.4}
          />
        ))}

      {/* Narrow hunting torch cone scanning the 8 perched birds in Beat 4 */}
      {isScanning && (
        <group position={[scanX, 6.4, 0.35]}>
          <pointLight color="#FFE4A0" intensity={5.6} distance={5} />
          <VolumetricBeam
            position={[0, 0, 0]}
            radiusBottom={0.65}
            height={3.6}
            color="#FFE08A"
            opacity={0.28}
          />
        </group>
      )}

      {/* 8 Perched CC0 Barn Owls on Lower Wire (Evenly spaced 0.56m apart, zero overlap, stand clipped) */}
      {isRedAlert && (
        <pointLight
          position={[0, 4.3, -1.8]}
          color="#EF4444"
          intensity={3.5 + alertPulse * 4.5}
          distance={12}
        />
      )}
      {showEightMode &&
        EIGHT_BIRD_X.map((bx, idx) => {
          const lit = isScanning && Math.abs(scanNorm - idx) < 0.65;
          return (
            <GlbModel
              key={`b8-${idx}`}
              assetPath="project_assets/models/barn_owl.glb"
              position={[bx, 4.0 + 0.028 * bx * bx + 0.23, 0.25]}
              rotation={[0, idx % 2 === 0 ? 0.25 : -0.25, 0]}
              scale={0.36}
              emissiveColor={lit ? '#FBBF24' : '#991B1B'}
              emissiveIntensity={lit ? 0.55 : 0.14 + alertPulse * 0.18}
              clipBelowY={3.96}
            />
          );
        })}
    </group>
  );
};

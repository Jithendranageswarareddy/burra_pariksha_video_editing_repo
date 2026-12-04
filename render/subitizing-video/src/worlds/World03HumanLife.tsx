import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {AnimatedGlbActor} from '../components/AnimatedGlbActor';
import {CivilianCrowd} from '../components/CivilianCrowd';
import {GlbModel} from '../components/GlbModel';
import {HdriLighting, PbrBox, PbrPlane} from '../components/PbrEnvironment';
import {VolumetricBeam} from '../components/ThreeStage';

export const World03HumanLife: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  // Shots 15 (41.1-43.8), 18 (50.633-53.3), 22 (61.2-64.667), 25-26 (70.1-74.544) show 22-24 passing civilians
  const showCrowd =
    (t >= 41.1 && t < 43.8) || (t >= 50.633 && t < 53.3) || (t >= 61.2 && t < 64.667) || t >= 70.1;
  const isExitPhase = t >= 61.2;

  const scanIdx =
    t >= 47.6 && t < 50.633
      ? interpolate(frame, [1428, 1519], [0, 6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
      : interpolate(frame, [1599, 1669], [0, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scanX = interpolate(scanIdx, [0, 5], [0.55, 2.05]);

  return (
    <group visible={visible}>
      {visible && <HdriLighting hdrPath="project_assets/hdris/aarfontein_dusk_1k.hdr" intensity={0.8} />}

      {/* Real PBR Cobblestone Courtyard & Brick Enclosure Walls */}
      <PbrPlane
        textureDir="project_assets/textures/cobblestone_floor_01"
        size={[26, 26]}
        repeat={[7, 7]}
        tint="#8C8378"
      />
      <PbrBox
        textureDir="project_assets/textures/brick_wall_005"
        args={[7.5, 9, 0.7]}
        repeat={[3, 3]}
        position={[-5.4, 4.5, -4.0]}
        tint="#786A5E"
      />
      <PbrBox
        textureDir="project_assets/textures/brick_wall_005"
        args={[7.5, 9, 0.7]}
        repeat={[3, 3]}
        position={[5.4, 4.5, -4.0]}
        tint="#786A5E"
      />
      <PbrBox
        textureDir="project_assets/textures/brick_wall_005"
        args={[4.2, 4.2, 0.7]}
        repeat={[2, 2]}
        position={[0, 7.2, -4.0]}
        tint="#786A5E"
      />

      {/* Quaternius Street Buildings outside the sunlit exit doorway */}
      <GlbModel
        assetPath="project_assets/models/Building1_Large.glb"
        position={[-4.5, 0, -10.5]}
        scale={1.8}
      />
      <GlbModel
        assetPath="project_assets/models/Building1_Large.glb"
        position={[4.5, 0, -11.0]}
        rotation={[0, -0.4, 0]}
        scale={1.8}
      />

      {/* Blazing sunlit escape doorway light pouring into courtyard */}
      <mesh position={[0, 2.6, -4.5]}>
        <planeGeometry args={[3.6, 5.2]} />
        <meshBasicMaterial color="#FFF6DF" />
      </mesh>
      <pointLight position={[0, 3.2, -3.2]} color="#FFF3D1" intensity={isExitPhase ? 7.5 : 4.2} distance={18} />
      <VolumetricBeam
        position={[0, 4.4, -3.5]}
        rotation={[-Math.PI / 2.3, 0, 0]}
        radiusTop={1.2}
        radiusBottom={3.4}
        height={10.5}
        color="#FFEAB8"
        opacity={isExitPhase ? 0.22 : 0.14}
      />

      {/* Phase A (41.1..61.2s): Real Human Courtyard Wooden Table with small vs crowded props */}
      {!isExitPhase && (
        <group>
          <GlbModel assetPath="project_assets/models/wooden_table_02.gltf" position={[0, 0, 0]} scale={1.5} />
          {/* Left clear cluster (2-3 brass lanterns/props lit cleanly by morning window) */}
          <pointLight position={[-1.3, 3.4, 0.8]} color="#FFE4A8" intensity={4.8} distance={8} />
          {[-1.55, -1.25, -0.95].map((lx, idx) => (
            <GlbModel
              key={`lt3-${idx}`}
              assetPath="project_assets/models/brass_diya_lantern.gltf"
              position={[lx, 1.15, idx === 1 ? -0.25 : 0.15]}
              scale={1.15}
              emissiveColor="#FF9F2E"
              emissiveIntensity={0.22}
            />
          ))}

          {/* Right crowded shadow side (6-7 items under narrow roving search shaft) */}
          {[0.6, 0.9, 1.2, 1.5, 1.8, 1.05, 1.45].map((rx, idx) => (
            <GlbModel
              key={`rc7-${idx}`}
              assetPath="project_assets/models/old_military_crate.gltf"
              position={[rx, 1.15, (idx % 2 === 0 ? -0.22 : 0.22)]}
              scale={0.18}
            />
          ))}
          {((t >= 47.6 && t < 50.633) || (t >= 53.3 && t < 55.633) || t >= 58.667) && (
            <VolumetricBeam
              position={[scanX, 4.2, 0.1]}
              radiusTop={0.08}
              radiusBottom={0.5}
              height={3.1}
              color="#FFE08A"
              opacity={0.24}
            />
          )}

          {/* Hero civilian walking past table */}
          <AnimatedGlbActor
            assetPath="project_assets/models/CesiumMan.glb"
            position={[-2.2, 0, 1.8]}
            rotation={[0, 0.5, 0]}
            scale={0.96}
            tintColor="#5C4E42"
            speed={t >= 50.633 && t < 53.3 ? 1.1 : 0.2}
          />
        </group>
      )}

      {/* Phase B (61.2..74.544s): Final 5 Challenge Props on Pedestal Table Before Sunlit Exit */}
      {isExitPhase && (
        <group>
          <GlbModel assetPath="project_assets/models/wooden_table_02.gltf" position={[0, 0, 0]} scale={1.35} />
          {[-0.95, -0.48, 0.0, 0.48, 0.95].map((px, idx) => (
            <GlbModel
              key={`ex5-${idx}`}
              assetPath="project_assets/models/brass_diya_lantern.gltf"
              position={[px, 1.04, idx % 2 === 0 ? 0.14 : -0.14]}
              scale={1.35}
              emissiveColor="#FF9F2E"
              emissiveIntensity={0.28}
            />
          ))}
        </group>
      )}

      {/* Passing Human Courtyard Crowd (24 instanced civilians on designated crowd shots) */}
      {showCrowd && (
        <CivilianCrowd
          count={24}
          spreadX={7.2}
          spreadZ={5.5}
          center={[0, 0, -1.6]}
          moveRadius={0.45}
          speed={0.85}
          seedPrefix="courtyard"
        />
      )}
    </group>
  );
};

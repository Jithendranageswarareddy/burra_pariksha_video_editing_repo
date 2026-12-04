import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {AnimatedGlbActor} from '../components/AnimatedGlbActor';
import {CivilianCrowd} from '../components/CivilianCrowd';
import {GlbModel} from '../components/GlbModel';
import {HdriLighting, PbrBox, PbrPlane} from '../components/PbrEnvironment';
import {VolumetricBeam} from '../components/ThreeStage';
import {getActiveShotMeta} from './StoryboardDirector';

export const World03HumanLife: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const shot = getActiveShotMeta(frame);
  const showCrowd = Boolean(shot.characters.instanced_crowd);
  const crowdState = (shot.characters.crowd_state ?? 'walk') as 'idle' | 'walk' | 'run';
  const expectedCount = shot.expected_count ?? 5;
  const isExitPhase = t >= 61.2;

  const scanIdx =
    t >= 47.6 && t < 50.633
      ? interpolate(frame, [1428, 1519], [0, 6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
      : interpolate(frame, [1599, 1669], [0, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scanX = interpolate(scanIdx, [0, 5], [0.55, 2.05]);

  // Exact counts on left vs right table clusters
  const leftCount = expectedCount === 2 ? 2 : expectedCount === 3 ? 3 : 0;
  const rightCount = expectedCount === 7 ? 7 : expectedCount === 6 ? 6 : 0;

  return (
    <group visible={visible}>
      {visible && <HdriLighting hdrPath="project_assets/hdris/aarfontein_dusk_1k.hdr" intensity={0.8} />}

      {/* Real PBR Cobblestone Courtyard & Brick Walls */}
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

      {/* Quaternius Street Buildings outside sunlit exit doorway */}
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

      {/* Radiant escape doorway light placed behind crowd outer radius */}
      <mesh position={[0, 2.6, -6.8]}>
        <planeGeometry args={[4.2, 5.8]} />
        <meshBasicMaterial color="#FFF6DF" />
      </mesh>
      <pointLight position={[0, 3.2, -3.2]} color="#FFF3D1" intensity={isExitPhase ? 7.5 : 4.2} distance={18} />
      <VolumetricBeam
        position={[0, 4.4, -3.5]}
        rotation={[-Math.PI / 2.3, 0, 0]}
        radiusBottom={3.6}
        height={10.5}
        color="#FFEAB8"
        opacity={isExitPhase ? 0.22 : 0.14}
      />

      {/* Phase A (41.1..61.2s): Courtyard Table with exact expected_count objects */}
      {!isExitPhase && (
        <group>
          <GlbModel assetPath="project_assets/models/wooden_table_02.gltf" position={[0, 0, 0]} scale={1.5} />
          <pointLight position={[-1.3, 3.4, 0.8]} color="#FFE4A8" intensity={4.8} distance={8} />
          {[-1.55, -1.25, -0.95].slice(0, leftCount).map((lx, idx) => (
            <GlbModel
              key={`lt-${idx}`}
              assetPath="project_assets/models/brass_diya_lantern.gltf"
              position={[lx, 1.15, idx === 1 ? -0.25 : 0.15]}
              scale={1.15}
              emissiveColor="#FF9F2E"
              emissiveIntensity={0.22}
            />
          ))}
          {[0.6, 0.9, 1.2, 1.5, 1.8, 1.05, 1.45].slice(0, rightCount).map((rx, idx) => (
            <GlbModel
              key={`rc-${idx}`}
              assetPath="project_assets/models/old_military_crate.gltf"
              position={[rx, 1.15, idx % 2 === 0 ? -0.22 : 0.22]}
              scale={0.18}
            />
          ))}
          {rightCount >= 6 && (
            <VolumetricBeam
              position={[scanX, 4.2, 0.1]}
              radiusBottom={0.55}
              height={3.1}
              color="#FFE08A"
              opacity={0.24}
            />
          )}

          {/* Desaturated earthy human civilian standing/walking past table */}
          <AnimatedGlbActor
            assetPath="project_assets/models/CesiumMan.glb"
            position={[-2.3, 0, 1.8]}
            rotation={[0, 0.5, 0]}
            scale={0.94}
            tintColor="#4A3B31"
            clipName="walk"
            speed={crowdState === 'idle' ? 0.0 : 0.95}
          />
        </group>
      )}

      {/* Phase B (61.2..74.544s): Final 5 Challenge Props Seated Squarely on Tabletop */}
      {isExitPhase && (
        <group>
          <GlbModel assetPath="project_assets/models/wooden_table_02.gltf" position={[0, 0, 0]} scale={1.45} />
          {[-0.68, -0.34, 0.0, 0.34, 0.68].slice(0, expectedCount).map((px, idx) => (
            <GlbModel
              key={`ex5-${idx}`}
              assetPath="project_assets/models/brass_diya_lantern.gltf"
              position={[px, 1.13, idx % 2 === 0 ? 0.12 : -0.12]}
              scale={1.05}
              emissiveColor="#FF9F2E"
              emissiveIntensity={0.28}
            />
          ))}
        </group>
      )}

      {/* 32 Earthy Civilians in Courtyard Outside Table Zone (zero intersections) */}
      {showCrowd && (
        <CivilianCrowd
          count={32}
          innerClearRadius={2.45}
          outerRadius={5.2}
          center={[0, 0, -0.8]}
          crowdState={crowdState}
          seedPrefix="courtyard32"
          humansOnly={true}
        />
      )}
    </group>
  );
};

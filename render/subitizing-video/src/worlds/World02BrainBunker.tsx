import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {CivilianCrowd} from '../components/CivilianCrowd';
import {GlbModel} from '../components/GlbModel';
import {HdriLighting, PbrBox, PbrPlane} from '../components/PbrEnvironment';
import {VolumetricBeam} from '../components/ThreeStage';
import {getActiveShotMeta} from './StoryboardDirector';

// Exactly 4 neat crates directly under the lantern
const FOUR_CRATE_POS: [number, number, number][] = [
  [-0.75, 0.0, -0.55],
  [0.75, 0.0, -0.55],
  [-0.75, 0.0, 0.55],
  [0.75, 0.0, 0.55],
];

// Exactly 6 crates for serial counting
const SIX_CRATE_X = [-2.0, -1.2, -0.4, 0.4, 1.2, 2.0];

export const World02BrainBunker: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();
  const shot = getActiveShotMeta(frame);
  const crowdState = (shot.characters.crowd_state ?? 'idle') as 'idle' | 'walk' | 'run';
  const expectedCount = shot.expected_count ?? 4;

  const isOverload = expectedCount >= 5;
  const alarmFlash = isOverload ? 0.5 + 0.5 * Math.sin(frame * 0.45) : 0;

  // 5th crate slams down at t=29.767s (frame 893)
  const fifthDropY = interpolate(frame, [893, 916], [5.8, 0.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const isScanning = expectedCount === 6;
  const scanIdx = interpolate(frame, [981, 1157], [0, 5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanX = interpolate(scanIdx, [0, 5], [-2.0, 2.0]);

  return (
    <group visible={visible}>
      {visible && <HdriLighting hdrPath="project_assets/hdris/birbeck_street_underpass_1k.hdr" intensity={0.62} />}

      {/* Real PBR Cobblestone Floor & Concrete Bunker Walls */}
      <PbrPlane
        textureDir="project_assets/textures/cobblestone_floor_01"
        size={[22, 22]}
        repeat={[6, 6]}
        tint="#737B84"
      />
      <PbrBox
        textureDir="project_assets/textures/concrete_wall_008"
        args={[16, 10, 0.6]}
        repeat={[4, 3]}
        position={[0, 5, -5.8]}
        tint="#636B75"
      />
      {[-3.6, 3.6].map((wx, wi) => (
        <PbrBox
          key={`wall-${wi}`}
          textureDir="project_assets/textures/concrete_wall_008"
          args={[0.7, 10, 14]}
          repeat={[3, 3]}
          position={[wx * 1.4, 5, 0]}
          tint="#58606A"
        />
      ))}

      {/* Large Brass Lantern dominating upper frame, illuminating crowd + crates */}
      <GlbModel
        assetPath="project_assets/models/brass_diya_lantern.gltf"
        position={[0, 4.1, 0]}
        scale={5.5}
      />
      {!isOverload && (
        <>
          <pointLight position={[0, 3.8, 0.2]} color="#FFAA33" intensity={8.0} distance={16} />
          <VolumetricBeam
            position={[0, 6.8, 0]}
            radiusBottom={4.2}
            height={7.4}
            color="#FFAA33"
            opacity={0.24}
          />
        </>
      )}

      {/* 32 Varied Desaturated Earthy Civilians in outer ring (zero crate intersection, inside lantern light) */}
      <CivilianCrowd
        count={32}
        innerClearRadius={2.35}
        outerRadius={4.35}
        center={[0, 0, 0]}
        crowdState={crowdState}
        seedPrefix="archive32"
      />

      {/* Exact Count = 4 Crates neatly under lantern */}
      {expectedCount === 4 &&
        FOUR_CRATE_POS.map(([cx, cy, cz], idx) => (
          <GlbModel
            key={`c4-${idx}`}
            assetPath="project_assets/models/old_military_crate.gltf"
            position={[cx, cy, cz]}
            rotation={[0, idx * 0.2, 0]}
            scale={0.72}
          />
        ))}

      {/* Exact Count = 5 Crates (4 outer + 5th slam center) */}
      {expectedCount === 5 && (
        <group>
          <pointLight position={[0, 3.4, 0.5]} color="#EF4444" intensity={3.5 + alarmFlash * 4.5} distance={11} />
          {FOUR_CRATE_POS.map(([cx, cy, cz], idx) => (
            <GlbModel
              key={`c5-${idx}`}
              assetPath="project_assets/models/old_military_crate.gltf"
              position={[cx * 1.35, cy, cz * 1.35]}
              scale={0.65}
            />
          ))}
          <GlbModel
            assetPath="project_assets/models/old_military_crate.gltf"
            position={[0, fifthDropY, 0]}
            scale={0.82}
          />
        </group>
      )}

      {/* Exact Count = 6 Crates scanned one-by-one during serial failure */}
      {isScanning && (
        <group>
          <GlbModel
            assetPath="project_assets/models/hanging_industrial_lamp.gltf"
            position={[scanX, 5.1, 0.2]}
            scale={1.8}
          />
          <pointLight position={[scanX, 2.8, 0.5]} color="#FDE68A" intensity={5.6} distance={5} />
          <VolumetricBeam
            position={[scanX, 4.9, 0.2]}
            radiusBottom={0.75}
            height={4.8}
            color="#FBBF24"
            opacity={0.3}
          />
          {SIX_CRATE_X.map((cx, idx) => (
            <GlbModel
              key={`c6-${idx}`}
              assetPath="project_assets/models/old_military_crate.gltf"
              position={[cx, 0, 0]}
              scale={0.52}
              emissiveColor={Math.abs(scanIdx - idx) < 0.6 ? '#FF7A00' : undefined}
              emissiveIntensity={0.45}
            />
          ))}
        </group>
      )}
    </group>
  );
};

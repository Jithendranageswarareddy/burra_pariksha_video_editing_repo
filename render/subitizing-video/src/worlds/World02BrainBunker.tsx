import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {CivilianCrowd} from '../components/CivilianCrowd';
import {GlbModel} from '../components/GlbModel';
import {HdriLighting, PbrBox, PbrPlane} from '../components/PbrEnvironment';
import {VolumetricBeam} from '../components/ThreeStage';

const FOUR_CRATE_POS: [number, number, number][] = [
  [-0.95, 0.0, -0.75],
  [0.95, 0.0, -0.75],
  [-0.95, 0.0, 0.85],
  [0.95, 0.0, 0.85],
];

const SIX_CRATE_X = [-1.95, -1.17, -0.39, 0.39, 1.17, 1.95];

export const World02BrainBunker: React.FC<{visible: boolean}> = ({visible}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const isOverload = t >= 29.767;
  const alarmFlash = isOverload ? 0.5 + 0.5 * Math.sin(frame * 0.45) : 0;

  // 5th crate drops sharply at t=29.767s
  const fifthDropY = interpolate(frame, [893, 916], [5.8, 0.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const isScanning = t >= 32.7;
  const scanIdx = interpolate(frame, [981, 1157], [0, 5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanX = interpolate(scanIdx, [0, 5], [-1.95, 1.95]);

  return (
    <group visible={visible}>
      {visible && <HdriLighting hdrPath="project_assets/hdris/birbeck_street_underpass_1k.hdr" intensity={0.62} />}

      {/* Real PBR Cobblestone Floor & Concrete Bunker Walls (ZERO flat color surfaces) */}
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
      {[-3.4, 3.4].map((wx, wi) => (
        <PbrBox
          key={`wall-${wi}`}
          textureDir="project_assets/textures/concrete_wall_008"
          args={[0.7, 10, 14]}
          repeat={[3, 3]}
          position={[wx * 1.4, 5, 0]}
          tint="#58606A"
        />
      ))}

      {/* Overhead Hanging Brass Lantern illuminating <=4 crates simultaneously (Parallel Processing) */}
      <GlbModel
        assetPath="project_assets/models/brass_diya_lantern.gltf"
        position={[0, 4.4, 0]}
        scale={3.5}
      />
      {!isOverload && (
        <>
          <pointLight position={[0, 4.0, 0.2]} color="#FFAA33" intensity={6.5} distance={14} />
          <VolumetricBeam
            position={[0, 6.2, 0]}
            radiusTop={0.4}
            radiusBottom={2.8}
            height={6.2}
            color="#FFAA33"
            opacity={0.22}
          />
        </>
      )}

      {/* 24+ Varied Rigged Civilian Brain-Workers (Calm idle <=4, frantic walking/running on 5+ overload) */}
      <CivilianCrowd
        count={24}
        spreadX={6.2}
        spreadZ={5.8}
        center={[0, 0, -0.8]}
        moveRadius={isOverload ? 0.55 : 0.03}
        speed={isOverload ? 1.35 : 0.08}
        seedPrefix="archive"
      />

      {/* Parallel <=4 Old Military Crates lit at once */}
      {!isOverload &&
        FOUR_CRATE_POS.map(([cx, cy, cz], idx) => (
          <GlbModel
            key={`c4-${idx}`}
            assetPath="project_assets/models/old_military_crate.gltf"
            position={[cx, cy, cz]}
            rotation={[0, idx * 0.25, 0]}
            scale={0.75}
          />
        ))}

      {/* 5th Crate Overload Slam (t = 29.767..32.7s) */}
      {isOverload && !isScanning && (
        <group>
          <pointLight position={[0, 3.4, 0.5]} color="#EF4444" intensity={3.5 + alarmFlash * 4.5} distance={11} />
          {FOUR_CRATE_POS.map(([cx, cy, cz], idx) => (
            <GlbModel
              key={`c4d-${idx}`}
              assetPath="project_assets/models/old_military_crate.gltf"
              position={[cx, cy, cz]}
              scale={0.7}
            />
          ))}
          <GlbModel
            assetPath="project_assets/models/old_military_crate.gltf"
            position={[0, fifthDropY, 0.1]}
            scale={0.85}
          />
        </group>
      )}

      {/* Serial Counting Mode: 6 Crates Scanned One-by-One by Narrow Lamp Shaft */}
      {isScanning && (
        <group>
          <GlbModel
            assetPath="project_assets/models/hanging_industrial_lamp.gltf"
            position={[scanX, 5.1, 0.2]}
            scale={1.8}
          />
          <pointLight position={[scanX, 2.8, 0.5]} color="#FDE68A" intensity={5.4} distance={5} />
          <VolumetricBeam
            position={[scanX, 4.9, 0.2]}
            radiusTop={0.1}
            radiusBottom={0.62}
            height={4.8}
            color="#FBBF24"
            opacity={0.28}
          />
          {SIX_CRATE_X.map((cx, idx) => (
            <GlbModel
              key={`c6-${idx}`}
              assetPath="project_assets/models/old_military_crate.gltf"
              position={[cx, 0, 0]}
              scale={0.55}
              emissiveColor={Math.abs(scanIdx - idx) < 0.6 ? '#FF7A00' : undefined}
              emissiveIntensity={0.45}
            />
          ))}
        </group>
      )}
    </group>
  );
};

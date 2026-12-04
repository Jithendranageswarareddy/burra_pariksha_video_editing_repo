import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';

export type CameraShot = {
  startFrame: number;
  endFrame: number;
  fromPos: [number, number, number];
  toPos: [number, number, number];
  fromTarget: [number, number, number];
  toTarget: [number, number, number];
  rollDeg?: number;
  shake?: number;
  fov?: number;
  fovEnd?: number;
  easing?: 'quad' | 'crashIn' | 'expoOut';
};

const CameraDirector: React.FC<{shots: CameraShot[]}> = ({shots}) => {
  const frame = useCurrentFrame();
  const {camera} = useThree();

  const activeShot = useMemo(() => {
    return (
      shots.find((s) => frame >= s.startFrame && frame < s.endFrame) ??
      shots[shots.length - 1]
    );
  }, [shots, frame]);

  const shotEasing =
    activeShot.easing === 'crashIn'
      ? Easing.out(Easing.exp)
      : activeShot.easing === 'expoOut'
        ? Easing.out(Easing.cubic)
        : Easing.inOut(Easing.quad);

  const progress = interpolate(
    frame,
    [activeShot.startFrame, Math.max(activeShot.startFrame + 1, activeShot.endFrame)],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: shotEasing,
    },
  );

  const px = activeShot.fromPos[0] + (activeShot.toPos[0] - activeShot.fromPos[0]) * progress;
  const py = activeShot.fromPos[1] + (activeShot.toPos[1] - activeShot.fromPos[1]) * progress;
  const pz = activeShot.fromPos[2] + (activeShot.toPos[2] - activeShot.fromPos[2]) * progress;

  const tx = activeShot.fromTarget[0] + (activeShot.toTarget[0] - activeShot.fromTarget[0]) * progress;
  const ty = activeShot.fromTarget[1] + (activeShot.toTarget[1] - activeShot.fromTarget[1]) * progress;
  const tz = activeShot.fromTarget[2] + (activeShot.toTarget[2] - activeShot.fromTarget[2]) * progress;

  const shake = activeShot.shake ?? 0;
  const sx = shake > 0 ? (Math.sin(frame * 1.9) * 0.6 + Math.cos(frame * 3.1) * 0.4) * shake : 0;
  const sy = shake > 0 ? (Math.cos(frame * 2.3) * 0.7 + Math.sin(frame * 3.7) * 0.3) * shake : 0;

  // Interpolate FOV smoothly between fov and fovEnd when specified
  const targetFov =
    activeShot.fov !== undefined
      ? activeShot.fov + ((activeShot.fovEnd ?? activeShot.fov) - activeShot.fov) * progress
      : 42;
  if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - targetFov) > 0.01) {
    camera.fov = targetFov;
    camera.updateProjectionMatrix();
  }

  camera.position.set(px + sx, py + sy, pz);
  camera.lookAt(tx, ty, tz);

  // Subtle deterministic handheld noise (0.2-0.5 deg) on every shot per spec Stage 6
  const handheldYawRad = ((Math.sin(frame * 0.19) * 0.32) * Math.PI) / 180;
  const handheldPitchRad = ((Math.cos(frame * 0.23) * 0.28) * Math.PI) / 180;
  const handheldRollRad = (((activeShot.rollDeg ?? 0) + Math.sin(frame * 0.17) * 0.35) * Math.PI) / 180;
  camera.rotateY(handheldYawRad);
  camera.rotateX(handheldPitchRad);
  camera.rotateZ(handheldRollRad);
  return null;
};

let cachedBeamAlphaTex: THREE.DataTexture | null = null;
function getSoftBeamAlphaTexture(): THREE.DataTexture {
  if (cachedBeamAlphaTex) return cachedBeamAlphaTex;
  const w = 16;
  const h = 64;
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    // y=0 is bottom in DataTexture, y=h-1 is top
    const v = y / (h - 1);
    const bottomFade = Math.min(1, v / 0.28);
    const topFade = Math.min(1, (1 - v) / 0.14);
    const alpha = Math.pow(bottomFade * topFade, 1.35);
    const val = Math.round(alpha * 255);
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      data[idx] = val;
      data[idx + 1] = val;
      data[idx + 2] = val;
      data[idx + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.needsUpdate = true;
  cachedBeamAlphaTex = tex;
  return tex;
}

export const VolumetricBeam: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  radiusTop?: number;
  radiusBottom?: number;
  height?: number;
  color?: string;
  opacity?: number;
}> = ({
  position,
  rotation = [0, 0, 0],
  radiusTop = 0.25,
  radiusBottom = 2.4,
  height = 8,
  color = '#FFAA44',
  opacity = 0.14,
}) => {
  const alphaTex = useMemo(() => getSoftBeamAlphaTexture(), []);
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, -height / 2, 0]}>
        <cylinderGeometry args={[radiusTop, radiusBottom, height, 24, 1, true]} />
        <meshBasicMaterial
          color={color}
          alphaMap={alphaTex}
          transparent
          opacity={opacity}
          depthWrite={false}
          side={THREE.FrontSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[0, -height / 2, 0]}>
        <cylinderGeometry args={[radiusTop * 0.45, radiusBottom * 0.55, height, 20, 1, true]} />
        <meshBasicMaterial
          color="#FFF7E6"
          alphaMap={alphaTex}
          transparent
          opacity={opacity * 0.7}
          depthWrite={false}
          side={THREE.FrontSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
};

const FloatingDust: React.FC<{count?: number; color?: string}> = ({
  count = 40,
  color = '#E2C9A0',
}) => {
  const frame = useCurrentFrame();
  const motes = useMemo(
    () =>
      Array.from({length: count}, (_, i) => ({
        x: (random(`v4dx-${i}`) - 0.5) * 12,
        y: random(`v4dy-${i}`) * 7 + 0.3,
        z: (random(`v4dz-${i}`) - 0.5) * 10,
        speed: 0.008 + random(`v4ds-${i}`) * 0.016,
        size: 0.014 + random(`v4dr-${i}`) * 0.024,
      })),
    [count],
  );

  return (
    <group>
      {motes.map((m, idx) => (
        <mesh
          key={idx}
          position={[
            m.x + Math.sin(frame * m.speed + idx) * 0.28,
            m.y + Math.cos(frame * m.speed * 0.8 + idx) * 0.22,
            m.z,
          ]}
        >
          <sphereGeometry args={[m.size, 5, 5]} />
          <meshBasicMaterial color={color} transparent opacity={0.42} />
        </mesh>
      ))}
    </group>
  );
};

export type MoodPreset = {
  skyTop: string;
  skyBottom: string;
  fogColor: string;
  fogNear: number;
  fogFar: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  keyColor: string;
  keyIntensity: number;
  rimColor: string;
  rimIntensity: number;
  dustColor: string;
  flashRed?: boolean;
};

export const ThreeStage: React.FC<{
  shots: CameraShot[];
  mood: MoodPreset;
  children: React.ReactNode;
}> = ({shots, mood, children}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  // Deterministic film grain pattern seed shifts subtly each frame
  const grainOffsetX = (frame * 37) % 100;
  const grainOffsetY = (frame * 53) % 100;
  const redPulse = mood.flashRed ? 0.14 + 0.14 * (0.5 + 0.5 * Math.sin(frame * 0.42)) : 0;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${mood.skyTop} 0%, ${mood.skyBottom} 100%)`,
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{fov: shots[0]?.fov ?? 42, near: 0.1, far: 120, position: shots[0]?.fromPos ?? [0, 3, 10]}}
      >
        <fog attach="fog" args={[mood.fogColor, mood.fogNear, mood.fogFar]} />
        <hemisphereLight args={[mood.hemiSky, mood.hemiGround, mood.hemiIntensity]} />
        <directionalLight
          position={[6, 12, 8]}
          intensity={mood.keyIntensity}
          color={mood.keyColor}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-7, 5, -7]} intensity={mood.rimIntensity} color={mood.rimColor} />
        <CameraDirector shots={shots} />
        <FloatingDust color={mood.dustColor} />
        {children}
      </ThreeCanvas>

      {/* Subtle thriller emergency edge pulse on overload/predator beats */}
      {redPulse > 0 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 42%, rgba(185, 28, 28, ${redPulse}) 100%)`,
          }}
        />
      )}

      {/* Deep cinematic film vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 44%, rgba(2, 4, 8, 0.78) 100%)',
        }}
      />

      {/* Lightweight deterministic film grain */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          opacity: 0.068,
          mixBlendMode: 'overlay',
          backgroundImage: `radial-gradient(rgba(255,255,255,0.65) 1px, transparent 0), radial-gradient(rgba(0,0,0,0.7) 1px, transparent 0)`,
          backgroundSize: '4px 4px',
          backgroundPosition: `${grainOffsetX}px ${grainOffsetY}px, ${grainOffsetX + 2}px ${grainOffsetY + 2}px`,
        }}
      />
    </AbsoluteFill>
  );
};

import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {useLoader, useThree} from '@react-three/fiber';
import {useTexture} from '@react-three/drei';
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js';
import {staticFile} from 'remotion';

export const HdriLighting: React.FC<{hdrPath: string; intensity?: number}> = ({
  hdrPath,
  intensity = 0.72,
}) => {
  const {scene} = useThree();
  const hdrTex = useLoader(RGBELoader, staticFile(hdrPath));

  useEffect(() => {
    hdrTex.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = hdrTex;
    scene.environmentIntensity = intensity;
    return () => {
      if (scene.environment === hdrTex) {
        scene.environment = null;
      }
    };
  }, [hdrTex, intensity, scene]);

  return null;
};

export const PbrPlane: React.FC<{
  textureDir: string;
  size: [number, number];
  repeat?: [number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  tint?: string;
  metalness?: number;
}> = ({
  textureDir,
  size,
  repeat = [4, 4],
  position = [0, 0, 0],
  rotation = [-Math.PI / 2, 0, 0],
  tint = '#B8B0A6',
  metalness = 0.08,
}) => {
  const [map, normalMap, roughnessMap] = useTexture([
    staticFile(`${textureDir}/albedo.jpg`),
    staticFile(`${textureDir}/normal.jpg`),
    staticFile(`${textureDir}/roughness.jpg`),
  ]);

  const configured = useMemo(() => {
    const m = map.clone();
    const n = normalMap.clone();
    const r = roughnessMap.clone();
    for (const tex of [m, n, r]) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat[0], repeat[1]);
      tex.needsUpdate = true;
    }
    m.colorSpace = THREE.SRGBColorSpace;
    return {m, n, r};
  }, [map, normalMap, roughnessMap, repeat]);

  return (
    <mesh position={position} rotation={rotation} receiveShadow>
      <planeGeometry args={size} />
      <meshStandardMaterial
        map={configured.m}
        normalMap={configured.n}
        roughnessMap={configured.r}
        color={tint}
        metalness={metalness}
        roughness={0.92}
      />
    </mesh>
  );
};

export const PbrBox: React.FC<{
  textureDir: string;
  args: [number, number, number];
  repeat?: [number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  tint?: string;
}> = ({textureDir, args, repeat = [2, 2], position = [0, 0, 0], rotation = [0, 0, 0], tint = '#A8A29E'}) => {
  const [map, normalMap, roughnessMap] = useTexture([
    staticFile(`${textureDir}/albedo.jpg`),
    staticFile(`${textureDir}/normal.jpg`),
    staticFile(`${textureDir}/roughness.jpg`),
  ]);

  const configured = useMemo(() => {
    const m = map.clone();
    const n = normalMap.clone();
    const r = roughnessMap.clone();
    for (const tex of [m, n, r]) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat[0], repeat[1]);
      tex.needsUpdate = true;
    }
    m.colorSpace = THREE.SRGBColorSpace;
    return {m, n, r};
  }, [map, normalMap, roughnessMap, repeat]);

  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial
        map={configured.m}
        normalMap={configured.n}
        roughnessMap={configured.r}
        color={tint}
        roughness={0.9}
      />
    </mesh>
  );
};

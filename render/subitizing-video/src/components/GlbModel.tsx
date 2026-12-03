import React, {useMemo} from 'react';
import {useGLTF} from '@react-three/drei';
import {staticFile} from 'remotion';
import type * as THREE from 'three';

const PRELOAD_ASSETS = [
  'assets/bird.glb',
  'assets/egg.glb',
  'assets/plate.glb',
  'assets/key.glb',
  'assets/tray.glb',
  'assets/pole.glb',
  'assets/grass_tuft.glb',
  'assets/doorway_frame.glb',
  'assets/pedestal.glb',
];

for (const asset of PRELOAD_ASSETS) {
  useGLTF.preload(staticFile(asset));
}

export const GlbModel: React.FC<{
  assetPath: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  emissiveColor?: string;
  emissiveIntensity?: number;
}> = ({
  assetPath,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  emissiveColor,
  emissiveIntensity = 0,
}) => {
  const gltf = useGLTF(staticFile(assetPath));
  const cloned = useMemo(() => {
    const c = gltf.scene.clone(true);
    c.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (emissiveColor && mesh.material) {
          const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
          mat.emissive.set(emissiveColor);
          mat.emissiveIntensity = emissiveIntensity;
          mesh.material = mat;
        }
      }
    });
    return c;
  }, [gltf.scene, emissiveColor, emissiveIntensity]);

  return (
    <primitive
      object={cloned}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};

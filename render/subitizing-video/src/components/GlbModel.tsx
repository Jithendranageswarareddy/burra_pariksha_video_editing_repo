import React, {useMemo} from 'react';
import {useGLTF} from '@react-three/drei';
import {staticFile} from 'remotion';
import * as THREE from 'three';

const PRELOAD_ASSETS = [
  'project_assets/models/CesiumMan.glb',
  'project_assets/models/Michelle.glb',
  'project_assets/models/barn_owl.glb',
  'project_assets/models/Building1_Large.glb',
  'project_assets/models/concrete_road_barrier.gltf',
  'project_assets/models/covered_car.gltf',
  'project_assets/models/hanging_industrial_lamp.gltf',
  'project_assets/models/brass_diya_lantern.gltf',
  'project_assets/models/old_military_crate.gltf',
  'project_assets/models/wooden_table_02.gltf',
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
  clipBelowY?: number;
}> = ({
  assetPath,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  emissiveColor,
  emissiveIntensity = 0,
  clipBelowY,
}) => {
  const gltf = useGLTF(staticFile(assetPath));
  const cloned = useMemo(() => {
    const c = gltf.scene.clone(true);
    const clipPlane = clipBelowY !== undefined ? new THREE.Plane(new THREE.Vector3(0, 1, 0), -clipBelowY) : null;
    c.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if ((emissiveColor || clipPlane) && mesh.material) {
          const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
          if (emissiveColor) {
            mat.emissive.set(emissiveColor);
            mat.emissiveIntensity = emissiveIntensity;
          }
          if (clipPlane) {
            mat.clippingPlanes = [clipPlane];
          }
          mesh.material = mat;
        }
      }
    });
    return c;
  }, [gltf.scene, emissiveColor, emissiveIntensity, clipBelowY]);

  return (
    <primitive
      object={cloned}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};

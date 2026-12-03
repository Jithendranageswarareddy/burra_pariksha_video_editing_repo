import React, {useMemo} from 'react';
import {useGLTF} from '@react-three/drei';
import {staticFile} from 'remotion';
import type * as THREE from 'three';

export const GlbModel: React.FC<{
  assetPath: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
}> = ({assetPath, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1}) => {
  const gltf = useGLTF(staticFile(assetPath));
  const cloned = useMemo(() => {
    const c = gltf.scene.clone(true);
    c.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return c;
  }, [gltf.scene]);

  return (
    <primitive
      object={cloned}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};

import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useGLTF} from '@react-three/drei';
import {SkeletonUtils} from 'three-stdlib';
import {staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const AnimatedGlbActor: React.FC<{
  assetPath: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  tintColor?: string;
  clipName?: 'idle' | 'walk' | 'run';
  clipOffsetSec?: number;
  speed?: number;
}> = ({
  assetPath,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  tintColor,
  clipName = 'idle',
  clipOffsetSec = 0,
  speed = 1,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const gltf = useGLTF(staticFile(assetPath));

  const {cloned, mixer, duration} = useMemo(() => {
    const sceneClone = SkeletonUtils.clone(gltf.scene);
    sceneClone.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (tintColor && mesh.material) {
          const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
          // Override near-white textures with desaturated earthy diffuse material
          mat.map = null;
          mat.color.set(tintColor);
          mat.roughness = 0.88;
          mat.metalness = 0.05;
          mat.needsUpdate = true;
          mesh.material = mat;
        }
      }
    });
    const m = new THREE.AnimationMixer(sceneClone);
    const matched =
      gltf.animations.find((a) => a.name.toLowerCase() === clipName.toLowerCase()) ??
      gltf.animations[0];
    let dur = 1.0;
    if (matched) {
      dur = Math.max(0.1, matched.duration);
      const action = m.clipAction(matched);
      action.play();
    }
    return {cloned: sceneClone, mixer: m, duration: dur};
  }, [gltf.scene, gltf.animations, tintColor, clipName]);

  const t = speed === 0 ? clipOffsetSec % duration : ((frame / fps) * speed + clipOffsetSec) % duration;
  mixer.setTime(t);

  return <primitive object={cloned} position={position} rotation={rotation} scale={scale} />;
};

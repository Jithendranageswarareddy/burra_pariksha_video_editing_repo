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
  clipOffsetSec?: number;
  speed?: number;
}> = ({
  assetPath,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  tintColor,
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
          if (mat.color) {
            mat.color.lerp(new THREE.Color(tintColor), 0.55);
          }
          mesh.material = mat;
        }
      }
    });
    const m = new THREE.AnimationMixer(sceneClone);
    const clip = gltf.animations[0];
    let dur = 1.0;
    if (clip) {
      dur = Math.max(0.1, clip.duration);
      const action = m.clipAction(clip);
      action.play();
    }
    return {cloned: sceneClone, mixer: m, duration: dur};
  }, [gltf.scene, gltf.animations, tintColor]);

  // Deterministic animation scrubbing strictly from useCurrentFrame()
  const t = ((frame / fps) * speed + clipOffsetSec) % duration;
  mixer.setTime(t);

  return <primitive object={cloned} position={position} rotation={rotation} scale={scale} />;
};

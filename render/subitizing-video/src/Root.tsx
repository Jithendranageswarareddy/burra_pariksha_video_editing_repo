import React from 'react';
import {Composition} from 'remotion';
import {SubitizingVideo} from './Composition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SubitizingVideo"
        component={SubitizingVideo}
        durationInFrames={2220}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};

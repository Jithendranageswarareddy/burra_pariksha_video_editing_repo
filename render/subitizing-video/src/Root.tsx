import React from 'react';
import {Composition, staticFile} from 'remotion';
import {getAudioDurationInSeconds} from '@remotion/media-utils';
import {SubitizingVideo} from './Composition';
import audioAnalysis from '../production/02_audio_analysis.json';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SubitizingVideo"
      component={SubitizingVideo}
      durationInFrames={audioAnalysis.totalFrames}
      fps={audioAnalysis.fps}
      width={1080}
      height={1920}
      calculateMetadata={async () => {
        const durationSec = await getAudioDurationInSeconds(
          staticFile('audio/narration_mastered.mp3'),
        );
        return {
          durationInFrames: Math.ceil(durationSec * audioAnalysis.fps),
          fps: audioAnalysis.fps,
        };
      }}
    />
  );
};

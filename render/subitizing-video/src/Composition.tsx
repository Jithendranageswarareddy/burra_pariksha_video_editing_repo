import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {Captions} from './components/Captions';
import {Scene01HighwayBirds} from './scenes/Scene01HighwayBirds';
import {Scene02ParallelBrain} from './scenes/Scene02ParallelBrain';
import {Scene03SerialCounting} from './scenes/Scene03SerialCounting';
import {Scene04EggsPlate} from './scenes/Scene04EggsPlate';
import {Scene05KeysTrayRule} from './scenes/Scene05KeysTrayRule';
import {Scene06ChallengeCta} from './scenes/Scene06ChallengeCta';
import soundDesign from '../production/11_sound_design.json';

const T = 12;

export const SubitizingVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#F7F4EC'}}>
      {/* Mastered Telugu Narration */}
      <Audio src={staticFile(soundDesign.narration.path)} volume={soundDesign.narration.volume} />

      {/* Subtle Ambient BGM with Smooth Fade-In & Fade-Out */}
      <Audio
        src={staticFile(soundDesign.bgm.path)}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, soundDesign.bgm.fadeInFrames], [0, 1], {
            extrapolateRight: 'clamp',
          });
          const fadeOut = interpolate(f, [2177, 2237], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return soundDesign.bgm.volume * fadeIn * fadeOut;
        }}
      />

      {/* Event-Synchronized CC0 Sound Effects */}
      {soundDesign.sfx.map((evt) => (
        <Sequence key={evt.id} from={evt.frame} durationInFrames={45}>
          <Audio src={staticFile(evt.path)} volume={evt.volume} />
        </Sequence>
      ))}

      {/* 6 Scenes with Motivated Transitions (Sum 2297 - 5*12 = 2237 exact frames) */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={545 + T}>
          <Scene01HighwayBirds />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({direction: 'from-bottom'})}
          timing={linearTiming({durationInFrames: T})}
        />
        <TransitionSeries.Sequence durationInFrames={357 + T}>
          <Scene02ParallelBrain />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: T})}
        />
        <TransitionSeries.Sequence durationInFrames={331 + T}>
          <Scene03SerialCounting />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({direction: 'from-right'})}
          timing={linearTiming({durationInFrames: T})}
        />
        <TransitionSeries.Sequence durationInFrames={287 + T}>
          <Scene04EggsPlate />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({direction: 'from-right'})}
          timing={linearTiming({durationInFrames: T})}
        />
        <TransitionSeries.Sequence durationInFrames={317 + T}>
          <Scene05KeysTrayRule />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: T})}
        />
        <TransitionSeries.Sequence durationInFrames={400}>
          <Scene06ChallengeCta />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Secondary Telugu Unicode Word-Highlighted Captions */}
      <Captions />
    </AbsoluteFill>
  );
};

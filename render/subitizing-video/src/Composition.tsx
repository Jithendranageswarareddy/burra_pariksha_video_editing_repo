import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Captions} from './components/Captions';
import {ThreeStage} from './components/ThreeStage';
import {World01HighwayAmbush} from './worlds/World01HighwayAmbush';
import {World02BrainBunker} from './worlds/World02BrainBunker';
import {World03HumanLife} from './worlds/World03HumanLife';
import {World04DoorwayHope} from './worlds/World04DoorwayHope';
import {SHOTS_25BEATS, getMoodForFrame} from './worlds/shots_25beats';
import soundDesign from '../production/11_sound_design.json';

const WORLD_CUTS = [545, 1233, 1836];

export const SubitizingVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const mood = getMoodForFrame(frame);

  // Brief 4-frame exposure dip at world switches
  let cutDipOpacity = 0;
  for (const cut of WORLD_CUTS) {
    if (frame >= cut - 3 && frame <= cut + 4) {
      cutDipOpacity = Math.max(
        cutDipOpacity,
        interpolate(frame, [cut - 3, cut, cut + 4], [0, 0.72, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
      );
    }
  }

  // Understated closing brand mark emerging in doorway light during Beat 25
  const ctaOpacity = interpolate(frame, [2115, 2145], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#06080D'}}>
      {/* Mastered Telugu Narration */}
      <Audio src={staticFile(soundDesign.narration.path)} volume={soundDesign.narration.volume} />

      {/* Moody Background Score with Fade-In & Fade-Out */}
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

      {/* Beat-Synchronized CC0 Sound Effects */}
      {soundDesign.sfx.map((evt) => (
        <Sequence key={evt.id} from={evt.frame} durationInFrames={45}>
          <Audio src={staticFile(evt.path)} volume={evt.volume} />
        </Sequence>
      ))}

      {/* Single Persistent WebGL Director Stage Across All 4 Metaphor Worlds */}
      <ThreeStage shots={SHOTS_25BEATS} mood={mood}>
        <World01HighwayAmbush visible={frame < 545} />
        <World02BrainBunker visible={frame >= 545 && frame < 1233} />
        <World03HumanLife visible={frame >= 1233 && frame < 1836} />
        <World04DoorwayHope visible={frame >= 1836} />
      </ThreeStage>

      {/* Brief Cinematic Cut Exposure Dip */}
      {cutDipOpacity > 0 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            backgroundColor: `rgba(4, 6, 10, ${cutDipOpacity})`,
          }}
        />
      )}

      {/* Clean Minimal Brand Reveal Inside Radiant Doorway Light (Beat 25 only) */}
      {frame >= 2115 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            justifyContent: 'center',
            alignItems: 'center',
            paddingBottom: 240,
            opacity: ctaOpacity,
          }}
        >
          <div
            style={{
              textAlign: 'center',
              fontFamily: '"Noto Sans Telugu", system-ui, sans-serif',
            }}
          >
            <div
              style={{
                fontSize: 64,
                fontWeight: 900,
                color: '#181410',
                letterSpacing: 1,
                textShadow: '0 2px 24px rgba(255, 250, 235, 0.9)',
              }}
            >
              బుర్ర పరీక్ష
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 6,
                color: '#FF7A00',
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.45)',
              }}
            >
              FOLLOW FOR MORE
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Bottom-Center Telugu Word-Synced Captions */}
      <Captions />
    </AbsoluteFill>
  );
};

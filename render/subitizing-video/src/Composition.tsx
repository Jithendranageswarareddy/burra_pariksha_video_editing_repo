import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TenglishCaptions} from './components/TenglishCaptions';
import {ThreeStage} from './components/ThreeStage';
import {World01HighwayAmbush} from './worlds/World01HighwayAmbush';
import {World02BrainBunker} from './worlds/World02BrainBunker';
import {World03HumanLife} from './worlds/World03HumanLife';
import {STORYBOARD_SHOTS, getStoryboardMood} from './worlds/StoryboardDirector';
import soundDesign from '../production/11_sound_design.json';

const WORLD_CUTS = [545, 1233];

export const SubitizingVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const mood = getStoryboardMood(frame);

  // Brief 4-frame exposure dip at major world transitions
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

  const ctaOpacity = interpolate(frame, [2169, 2195], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#06080D'}}>
      {/* Master Voiceover Audio */}
      <Audio src={staticFile(soundDesign.narration.path)} volume={soundDesign.narration.volume} />

      {/* BGM Ducked -18 dB Under Voiceover (0.125 linear amplitude ≈ -18 dB) */}
      <Audio
        src={staticFile(soundDesign.bgm.path)}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 30], [0, 1], {extrapolateRight: 'clamp'});
          const fadeOut = interpolate(f, [2177, 2237], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return 0.125 * fadeIn * fadeOut;
        }}
      />

      {/* Storyboard-Aligned Sound Effects */}
      {soundDesign.sfx.map((evt) => (
        <Sequence key={evt.id} from={evt.frame} durationInFrames={55}>
          <Audio
            src={staticFile(evt.path)}
            volume={evt.volume}
            startFrom={evt.path.includes('impact.ogg') ? 36 : evt.path.includes('whoosh.ogg') ? 24 : 0}
          />
        </Sequence>
      ))}

      {/* Single Persistent WebGL Director Stage Driven by project/storyboard.json */}
      <ThreeStage shots={STORYBOARD_SHOTS} mood={mood}>
        <World01HighwayAmbush visible={frame < 545} />
        <World02BrainBunker visible={frame >= 545 && frame < 1233} />
        <World03HumanLife visible={frame >= 1233} />
      </ThreeStage>

      {cutDipOpacity > 0 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            backgroundColor: `rgba(4, 6, 10, ${cutDipOpacity})`,
          }}
        />
      )}

      {/* Tenglish-only Brand Mark in Radiant Exit Light (Shot 26: 72.3s+) */}
      {frame >= 2169 && (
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
              fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
            }}
          >
            <div
              style={{
                fontSize: 58,
                fontWeight: 900,
                color: '#181410',
                letterSpacing: 2,
                textShadow: '0 2px 24px rgba(255, 250, 235, 0.9)',
              }}
            >
              BURRA PARIKSHA
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 6,
                color: '#FF7A00',
              }}
            >
              FOLLOW FOR MORE
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Bottom-Centre Tenglish Subtitles with #FF7A00 Key Word */}
      <TenglishCaptions />
    </AbsoluteFill>
  );
};

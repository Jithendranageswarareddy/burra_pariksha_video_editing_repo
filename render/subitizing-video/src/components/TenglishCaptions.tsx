import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import tenglishData from '../../../../project/words_tenglish.json';

type Beat = {
  beat: number;
  segment: number;
  start: number;
  end: number;
  words: string[];
  key_word: string;
};

const beats: Beat[] = tenglishData.beats;

export const TenglishCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const currentSec = frame / fps;

  const activeBeat = beats.find((b) => currentSec >= b.start && currentSec <= b.end + 0.12);

  if (!activeBeat) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 260,
        paddingLeft: 80,
        paddingRight: 80,
      }}
    >
      <div
        style={{
          fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.3,
          textAlign: 'center',
          color: '#FFFFFF',
          letterSpacing: 0.4,
          textShadow: '0 4px 18px rgba(0, 0, 0, 0.98), 0 2px 6px rgba(0, 0, 0, 0.98)',
        }}
      >
        {activeBeat.words.map((word, idx) => {
          const isKey = word === activeBeat.key_word;
          return (
            <span
              key={`${activeBeat.beat}-${idx}`}
              style={{
                color: isKey ? '#FF7A00' : '#FFFFFF',
              }}
            >
              {idx > 0 ? ' ' : ''}
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

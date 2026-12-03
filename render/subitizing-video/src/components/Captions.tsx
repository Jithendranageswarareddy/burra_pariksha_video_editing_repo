import React, {useMemo} from 'react';
import {createTikTokStyleCaptions, type Caption} from '@remotion/captions';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import captionsData from '../../production/02_captions_words.json';

const rawCaptions: Caption[] = captionsData.map((w, i) => ({
  text: i > 0 && !w.text.startsWith(' ') ? ' ' + w.text : w.text,
  startMs: w.startMs,
  endMs: w.endMs,
  timestampMs: w.timestampMs,
  confidence: w.confidence,
}));

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const {pages} = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: rawCaptions,
        combineTokensWithinMilliseconds: 1500,
      }),
    [],
  );

  const activePage = pages.find(
    (p) => currentMs >= p.startMs && currentMs <= p.startMs + p.durationMs,
  );

  if (!activePage) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 350,
        paddingLeft: 90,
        paddingRight: 140,
      }}
    >
      <div
        style={{
          fontFamily: '"Noto Sans Telugu", system-ui, sans-serif',
          fontSize: 44,
          fontWeight: 800,
          lineHeight: 1.35,
          textAlign: 'center',
          color: '#FFFFFF',
          textShadow: '0 4px 16px rgba(0, 0, 0, 0.96), 0 2px 4px rgba(0, 0, 0, 0.95)',
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isCurrent = currentMs >= token.fromMs && currentMs < token.toMs;
          return (
            <span
              key={`${token.fromMs}-${idx}`}
              style={{
                color: isCurrent ? '#FF6B2B' : '#FFFFFF',
              }}
            >
              {token.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

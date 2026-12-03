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
        combineTokensWithinMilliseconds: 1600,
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
        paddingBottom: 340,
        paddingLeft: 90,
        paddingRight: 140,
      }}
    >
      <div
        style={{
          fontFamily: '"Noto Sans Telugu", system-ui, sans-serif',
          fontSize: 44,
          fontWeight: 800,
          lineHeight: 1.38,
          textAlign: 'center',
          color: '#FFFFFF',
          textShadow: '0 4px 14px rgba(15, 23, 42, 0.92), 0 1px 3px rgba(0,0,0,0.9)',
          backgroundColor: 'rgba(15, 23, 42, 0.35)',
          padding: '10px 22px',
          borderRadius: 14,
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isCurrent =
            currentMs >= token.fromMs && currentMs < token.toMs;
          return (
            <span
              key={`${token.fromMs}-${idx}`}
              style={{
                color: isCurrent ? '#FBBF24' : '#FFFFFF',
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

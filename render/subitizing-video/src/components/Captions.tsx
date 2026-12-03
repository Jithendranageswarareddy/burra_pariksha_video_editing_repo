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
        combineTokensWithinMilliseconds: 950,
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
        paddingLeft: 80,
        paddingRight: 140,
      }}
    >
      <div
        style={{
          fontFamily: '"Noto Sans Telugu", system-ui, sans-serif',
          fontSize: 46,
          fontWeight: 800,
          lineHeight: 1.35,
          textAlign: 'center',
          color: '#FFFFFF',
          textShadow: '0 4px 18px rgba(0, 0, 0, 0.98), 0 2px 6px rgba(0, 0, 0, 0.96)',
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isCurrent = currentMs >= token.fromMs && currentMs < token.toMs;
          return (
            <span
              key={`${token.fromMs}-${idx}`}
              style={{
                color: isCurrent ? '#FF7A00' : '#FFFFFF',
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

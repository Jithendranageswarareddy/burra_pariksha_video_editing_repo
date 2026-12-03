import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const PALETTE = {
  bg: '#090A10',
  bgCard: '#121420',
  accent: '#FF4F1A',
  blue: '#2F47FF',
  cyan: '#00E5FF',
  green: '#00E676',
  cream: '#EDEBE4',
  muted: 'rgba(237, 235, 228, 0.55)',
};

const SCENES = [
  {
    start: 0,
    end: 480,
    label: '01 / HOOK',
    telugu: 'హైవే పవర్ లైన్స్: 3 పక్షులు vs 8 పక్షులు',
    english: '3 BIRDS (INSTANT) vs 8 BIRDS (COUNTING)',
  },
  {
    start: 480,
    end: 960,
    label: '02 / PARALLEL',
    telugu: '4 వరకు ఒకే చూపులో — పారలల్ ప్రాసెసింగ్',
    english: 'UP TO 4 OBJECTS = PARALLEL PROCESSING',
  },
  {
    start: 960,
    end: 1320,
    label: '03 / SERIAL',
    telugu: '5 దాటితే — సీరియల్ కౌంటింగ్ మోడ్!',
    english: '5+ OBJECTS = SERIAL COUNTING MODE',
  },
  {
    start: 1320,
    end: 1680,
    label: '04 / EXAMPLES',
    telugu: '3 గుడ్లు vs 7 గుడ్లు • 2 కీస్ vs 6 కీస్',
    english: 'EVERYDAY EXAMPLES',
  },
  {
    start: 1680,
    end: 1950,
    label: '05 / RULE',
    telugu: 'తక్కువ ఉంటే పారలల్ • ఎక్కువ ఉంటే సీరియల్',
    english: '≤ 4 PARALLEL  |  ≥ 5 SERIAL',
  },
  {
    start: 1950,
    end: 2220,
    label: '06 / CHALLENGE',
    telugu: 'స్క్రీన్ పై ఎన్ని వస్తువులు? కామెంట్ చేయండి!',
    english: 'FOLLOW BURRA PARIKSHA • బుర్ర పరీక్ష',
  },
];

const Bird: React.FC<{x: number; y: number; delay: number; color: string}> = ({
  x,
  y,
  delay,
  color,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 12, stiffness: 180}});
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-14" rx="18" ry="13" fill={color} />
      <circle cx="14" cy="-24" r="9" fill={color} />
      <polygon points="22,-25 32,-22 22,-19" fill="#FFB300" />
      <polygon points="-16,-14 -30,-22 -24,-8" fill={color} />
      <line x1="-4" y1="-2" x2="-6" y2="8" stroke="#FFB300" strokeWidth="3" />
      <line x1="6" y1="-2" x2="8" y2="8" stroke="#FFB300" strokeWidth="3" />
    </g>
  );
};

export const SubitizingVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const currentScene =
    SCENES.find((s) => frame >= s.start && frame < s.end) || SCENES[SCENES.length - 1];
  const localFrame = frame - currentScene.start;
  const seconds = (frame / fps).toFixed(1).padStart(4, '0');

  const titleSpring = spring({
    frame: localFrame,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bg,
        color: PALETTE.cream,
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        overflow: 'hidden',
      }}
    >
      <Audio src={staticFile('audio.mp3')} />

      {/* Subtle radial glow background */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(47,71,255,0.18) 0%, rgba(9,10,16,0.95) 70%)',
        }}
      />

      {/* Subtle technical grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* HUD Top Bar */}
      <div
        style={{
          position: 'absolute',
          top: 70,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'monospace',
          fontSize: 22,
          letterSpacing: 2,
          color: PALETTE.muted,
          zIndex: 20,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: PALETTE.accent,
            }}
          />
          <span>BURRA PARIKSHA // బుర్ర పరీక్ష</span>
        </div>
        <span>{currentScene.label}</span>
      </div>

      {/* SCENE 1: Power Lines & Birds (0 - 480) */}
      {frame < 480 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <svg width="1080" height="900" viewBox="0 0 1080 900">
            {/* Power lines */}
            <line x1="0" y1="280" x2="1080" y2="280" stroke="#3B425E" strokeWidth="6" />
            <line x1="0" y1="560" x2="1080" y2="560" stroke="#3B425E" strokeWidth="6" />

            {/* 3 Birds on top wire */}
            {[320, 540, 760].map((x, i) => (
              <Bird key={i} x={x} y={272} delay={15 + i * 6} color={PALETTE.cyan} />
            ))}

            {/* 8 Birds on bottom wire */}
            {frame >= 180 &&
              [140, 250, 360, 470, 580, 690, 800, 910].map((x, i) => (
                <Bird key={i} x={x} y={552} delay={185 + i * 10} color={PALETTE.accent} />
              ))}

            {/* Eye scan reticle for 8 birds */}
            {frame >= 270 && (
              <circle
                cx={interpolate(frame, [270, 460], [140, 910], {
                  extrapolateRight: 'clamp',
                })}
                cy={535}
                r={42}
                fill="none"
                stroke={PALETTE.cream}
                strokeWidth="4"
                strokeDasharray="10 6"
              />
            )}
          </svg>

          <div
            style={{
              position: 'absolute',
              top: 330,
              right: 80,
              background: 'rgba(0, 230, 118, 0.15)',
              border: `2px solid ${PALETTE.green}`,
              padding: '14px 28px',
              borderRadius: 16,
              fontSize: 38,
              fontWeight: 800,
              color: PALETTE.green,
              opacity: interpolate(frame, [40, 60], [0, 1], {extrapolateRight: 'clamp'}),
            }}
          >
            3 ✓ INSTANT
          </div>

          {frame >= 260 && (
            <div
              style={{
                position: 'absolute',
                top: 630,
                right: 80,
                background: 'rgba(255, 79, 26, 0.15)',
                border: `2px solid ${PALETTE.accent}`,
                padding: '14px 28px',
                borderRadius: 16,
                fontSize: 38,
                fontWeight: 800,
                color: PALETTE.accent,
              }}
            >
              8 ? COUNTING...
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* SCENE 2: Parallel Processing <= 4 (480 - 960) */}
      {frame >= 480 && frame < 960 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div
            style={{
              transform: `scale(${titleSpring})`,
              textAlign: 'center',
              marginBottom: 80,
            }}
          >
            <div style={{fontSize: 32, color: PALETTE.cyan, letterSpacing: 4, fontWeight: 700}}>
              BRAIN MODE 01
            </div>
            <div style={{fontSize: 78, fontWeight: 900, marginTop: 12}}>PARALLEL PROCESSING</div>
            <div style={{fontSize: 42, color: PALETTE.muted, marginTop: 10}}>
              పారలల్ ప్రాసెసింగ్ (≤ 4)
            </div>
          </div>

          <div style={{display: 'flex', gap: 50}}>
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                style={{
                  width: 140,
                  height: 140,
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${PALETTE.cyan}, ${PALETTE.blue})`,
                  boxShadow: `0 0 50px ${PALETTE.blue}`,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  fontSize: 54,
                  fontWeight: 900,
                  transform: `scale(${spring({
                    frame: localFrame - 20,
                    fps,
                    config: {damping: 10},
                  })})`,
                }}
              >
                {n}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 3: Serial Counting >= 5 (960 - 1320) */}
      {frame >= 960 && frame < 1320 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div
            style={{
              transform: `scale(${titleSpring})`,
              textAlign: 'center',
              marginBottom: 80,
            }}
          >
            <div style={{fontSize: 32, color: PALETTE.accent, letterSpacing: 4, fontWeight: 700}}>
              BRAIN MODE 02
            </div>
            <div style={{fontSize: 78, fontWeight: 900, marginTop: 12}}>SERIAL COUNTING</div>
            <div style={{fontSize: 42, color: PALETTE.muted, marginTop: 10}}>
              సీరియల్ కౌంటింగ్ (5+)
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 45,
            }}
          >
            {[1, 2, 3, 4, 5, 6].map((n, idx) => {
              const active = localFrame >= 40 + idx * 35;
              return (
                <div
                  key={n}
                  style={{
                    width: 140,
                    height: 140,
                    borderRadius: '50%',
                    border: `4px solid ${active ? PALETTE.accent : '#2A2E45'}`,
                    backgroundColor: active ? 'rgba(255,79,26,0.22)' : 'transparent',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: 52,
                    fontWeight: 900,
                    color: active ? PALETTE.cream : '#4A5070',
                  }}
                >
                  {active ? n : '•'}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 4: Everyday Examples (1320 - 1680) */}
      {frame >= 1320 && frame < 1680 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 60}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 50, width: '100%'}}>
            <div
              style={{
                background: PALETTE.bgCard,
                border: `2px solid ${PALETTE.green}`,
                borderRadius: 28,
                padding: 45,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{fontSize: 46, fontWeight: 800, color: PALETTE.green}}>3 EGGS / 2 KEYS</div>
                <div style={{fontSize: 32, color: PALETTE.muted, marginTop: 8}}>
                  Instant Recognition (Parallel)
                </div>
              </div>
              <div style={{fontSize: 64}}>🥚🥚🥚</div>
            </div>

            <div
              style={{
                background: PALETTE.bgCard,
                border: `2px solid ${PALETTE.accent}`,
                borderRadius: 28,
                padding: 45,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{fontSize: 46, fontWeight: 800, color: PALETTE.accent}}>
                  7 EGGS / 6 KEYS
                </div>
                <div style={{fontSize: 32, color: PALETTE.muted, marginTop: 8}}>
                  Stop & Count (Serial)
                </div>
              </div>
              <div style={{fontSize: 54}}>🔑🔑🔑🔑🔑🔑</div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 5: Rule Summary (1680 - 1950) */}
      {frame >= 1680 && frame < 1950 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 70}}>
          <div style={{textAlign: 'center', transform: `scale(${titleSpring})`}}>
            <div style={{fontSize: 110, fontWeight: 900, color: PALETTE.cyan}}>≤ 4 → FAST</div>
            <div style={{fontSize: 40, color: PALETTE.muted, marginBottom: 60}}>
              Parallel Processing
            </div>
            <div style={{fontSize: 110, fontWeight: 900, color: PALETTE.accent}}>≥ 5 → COUNT</div>
            <div style={{fontSize: 40, color: PALETTE.muted}}>Serial Counting</div>
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 6: Interactive Challenge & CTA (1950 - 2220) */}
      {frame >= 1950 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 60}}>
          <div style={{display: 'flex', gap: 36, marginBottom: 70}}>
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: 20,
                  backgroundColor: PALETTE.accent,
                  transform: `rotate(${n * 15}deg) scale(${titleSpring})`,
                }}
              />
            ))}
          </div>
          <div style={{fontSize: 68, fontWeight: 900, textAlign: 'center'}}>
            HOW MANY OBJECTS?
          </div>
          <div
            style={{
              marginTop: 40,
              padding: '22px 48px',
              borderRadius: 999,
              background: PALETTE.blue,
              fontSize: 38,
              fontWeight: 800,
            }}
          >
            FOLLOW: బుర్ర పరీక్ష (BURRA PARIKSHA)
          </div>
        </AbsoluteFill>
      )}

      {/* Bottom Captions */}
      <div
        style={{
          position: 'absolute',
          bottom: 140,
          left: 60,
          right: 60,
          background: 'rgba(12, 14, 24, 0.85)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 24,
          padding: '28px 36px',
          textAlign: 'center',
          zIndex: 20,
        }}
      >
        <div style={{fontSize: 40, fontWeight: 800, color: PALETTE.cream, lineHeight: 1.35}}>
          {currentScene.telugu}
        </div>
        <div
          style={{
            fontSize: 24,
            fontFamily: 'monospace',
            color: PALETTE.cyan,
            marginTop: 10,
            letterSpacing: 1.5,
          }}
        >
          {currentScene.english}
        </div>
      </div>

      {/* Bottom Timecode */}
      <div
        style={{
          position: 'absolute',
          bottom: 65,
          right: 60,
          fontFamily: 'monospace',
          fontSize: 22,
          color: PALETTE.muted,
        }}
      >
        REC {seconds}s / 74.0s
      </div>
    </AbsoluteFill>
  );
};

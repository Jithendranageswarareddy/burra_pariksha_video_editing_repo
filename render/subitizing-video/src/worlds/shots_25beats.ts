import type {CameraShot, MoodPreset} from '../components/ThreeStage';

// 25 high-tension survival thriller shots mapped 1:1 to 05_storyboard_25beats.json
export const SHOTS_25BEATS: CameraShot[] = [
  // WORLD 1: NIGHT HIGHWAY AMBUSH (0..545)
  {
    // Beat 1 (0..86): Low-angle asphalt crane-up through grass silhouettes against twin headlights
    startFrame: 0,
    endFrame: 86,
    fromPos: [0.45, 0.95, 12.2],
    toPos: [0.0, 3.8, 10.4],
    fromTarget: [0, 2.8, -2],
    toTarget: [0, 5.1, 0],
    fov: 46,
    easing: 'expoOut',
  },
  {
    // Beat 2 (86..170): Wild dolly push-in locking onto 3 safe targets on upper wire
    startFrame: 86,
    endFrame: 170,
    fromPos: [-1.15, 5.05, 9.6],
    toPos: [0.3, 5.35, 7.2],
    fromTarget: [0, 5.45, 0],
    toTarget: [0, 5.45, 0],
    fov: 38,
    easing: 'crashIn',
  },
  {
    // Beat 3 (170..266): Aggressive crash-zoom out + sharp Dutch tilt + panic shake as 8 predators swarm
    startFrame: 170,
    endFrame: 266,
    fromPos: [0.2, 4.35, 7.6],
    toPos: [-0.45, 4.1, 11.4],
    fromTarget: [0, 4.25, 0],
    toTarget: [0, 4.25, 0],
    rollDeg: -5.8,
    shake: 0.075,
    fov: 46,
    easing: 'crashIn',
  },
  {
    // Beat 4 (266..363): Anxious hunting tracking pan + panic shake following narrow beam across 8 predators
    startFrame: 266,
    endFrame: 363,
    fromPos: [-1.55, 4.25, 7.5],
    toPos: [1.55, 4.32, 7.5],
    fromTarget: [-1.45, 4.18, 0],
    toTarget: [1.45, 4.18, 0],
    rollDeg: 2.2,
    shake: 0.052,
    fov: 37,
  },
  {
    // Beat 5 (363..459): Extreme macro crash push-in orbit onto the 3 calm safe targets
    startFrame: 363,
    endFrame: 459,
    fromPos: [-1.05, 5.7, 6.4],
    toPos: [0.85, 5.72, 5.6],
    fromTarget: [0, 5.45, 0],
    toTarget: [0, 5.45, 0],
    fov: 35,
    easing: 'expoOut',
  },
  {
    // Beat 6 (459..545): Threatening low-angle push-in looking up at 8 dark predators with heavy shake
    startFrame: 459,
    endFrame: 545,
    fromPos: [0.0, 2.0, 10.4],
    toPos: [0.22, 2.9, 7.8],
    fromTarget: [0, 4.35, 0],
    toTarget: [0, 4.35, 0],
    rollDeg: 3.6,
    shake: 0.068,
    fov: 45,
    easing: 'crashIn',
  },

  // WORLD 2: FIGHTER JET COCKPIT / BRAIN BUNKER (545..1233)
  {
    // Beat 7 (545..637): Aggressive crane dive into dark fighter-jet cockpit command bay
    startFrame: 545,
    endFrame: 637,
    fromPos: [0.0, 7.5, 11.4],
    toPos: [0.35, 3.05, 8.6],
    fromTarget: [0, 1.5, 0],
    toTarget: [0, 1.85, 0],
    fov: 45,
    easing: 'crashIn',
  },
  {
    // Beat 8 (637..741): Smooth orbit around 4 emerald-gold green AI-locked targets
    startFrame: 637,
    endFrame: 741,
    fromPos: [-1.95, 2.65, 7.9],
    toPos: [1.85, 2.8, 7.4],
    fromTarget: [0, 1.9, 0],
    toTarget: [0, 1.9, 0],
    fov: 40,
  },
  {
    // Beat 9 (741..813): Crisp dolly crash-in as tactical green AI locks snap cleanly
    startFrame: 741,
    endFrame: 813,
    fromPos: [0.25, 2.55, 8.6],
    toPos: [0.0, 2.15, 7.3],
    fromTarget: [0, 1.9, 0],
    toTarget: [0, 1.9, 0],
    fov: 40,
    easing: 'crashIn',
  },
  {
    // Beat 10 (813..893): Locked-on forward cockpit POV glide (zero darting)
    startFrame: 813,
    endFrame: 893,
    fromPos: [0.0, 2.0, 7.3],
    toPos: [0.0, 2.0, 6.2],
    fromTarget: [0, 1.9, 0],
    toTarget: [0, 1.9, 0],
    fov: 40,
  },
  {
    // Beat 11 (893..981): Whip-tilt + violent panic shake as 5th dark threat slams down & red alarm triggers
    startFrame: 893,
    endFrame: 981,
    fromPos: [0.0, 2.4, 5.8],
    toPos: [-0.45, 3.0, 9.6],
    fromTarget: [0, 1.85, 0],
    toTarget: [0, 1.65, 0],
    rollDeg: -6.2,
    shake: 0.095,
    fov: 46,
    easing: 'crashIn',
  },
  {
    // Beat 12 (981..1067): Tense manual cockpit scan pan across threats 1->3 under red alarm
    startFrame: 981,
    endFrame: 1067,
    fromPos: [-1.55, 2.3, 6.6],
    toPos: [-0.05, 2.25, 6.5],
    fromTarget: [-1.45, 1.75, 0],
    toTarget: [0.0, 1.75, 0],
    shake: 0.048,
    fov: 37,
  },
  {
    // Beat 13 (1067..1157): Rapid stepped POV darting across threats 4->6 with panic shake
    startFrame: 1067,
    endFrame: 1157,
    fromPos: [0.0, 2.2, 6.2],
    toPos: [1.6, 2.32, 6.4],
    fromTarget: [0.1, 1.75, 0],
    toTarget: [1.45, 1.75, 0],
    rollDeg: 2.8,
    shake: 0.058,
    fov: 36,
  },
  {
    // Beat 14 (1157..1233): Pull-back crane showing overload delay across the dark cockpit bay
    startFrame: 1157,
    endFrame: 1233,
    fromPos: [0.75, 3.0, 7.2],
    toPos: [0.0, 5.2, 10.9],
    fromTarget: [0, 1.6, 0],
    toTarget: [0, 1.5, 0],
    shake: 0.032,
    fov: 45,
    easing: 'expoOut',
  },

  // WORLD 3: ESCAPE ROOM EGGS & KEYS (1233..1836)
  {
    // Beat 15 (1233..1314): Fast crane-down onto escape-room table cutting through shadow
    startFrame: 1233,
    endFrame: 1314,
    fromPos: [0.0, 6.9, 10.4],
    toPos: [-0.35, 3.45, 7.8],
    fromTarget: [0, 1.2, 0],
    toTarget: [-0.85, 1.15, 0],
    fov: 42,
    easing: 'crashIn',
  },
  {
    // Beat 16 (1314..1428): Swift push-in onto clear 3 eggs grabbed instantly
    startFrame: 1314,
    endFrame: 1428,
    fromPos: [-1.6, 3.2, 7.0],
    toPos: [-1.25, 2.65, 5.1],
    fromTarget: [-1.35, 1.15, 0],
    toTarget: [-1.35, 1.15, 0],
    fov: 38,
    easing: 'expoOut',
  },
  {
    // Beat 17 (1428..1519): Whip pan into deep corner shadow revealing 7 eggs causing search delay
    startFrame: 1428,
    endFrame: 1519,
    fromPos: [-0.4, 2.8, 6.2],
    toPos: [1.4, 2.95, 6.2],
    fromTarget: [0.1, 1.15, 0],
    toTarget: [1.35, 1.15, 0],
    rollDeg: -2.8,
    shake: 0.048,
    fov: 38,
    easing: 'crashIn',
  },
  {
    // Beat 18 (1519..1599): Fast grab-and-go dolly past sunlit entryway tray holding 2 brass keys
    startFrame: 1519,
    endFrame: 1599,
    fromPos: [-2.35, 3.3, 6.6],
    toPos: [-0.95, 2.75, 4.9],
    fromTarget: [-1.35, 1.15, 0],
    toTarget: [-1.35, 1.15, 0],
    fov: 38,
    easing: 'crashIn',
  },
  {
    // Beat 19 (1599..1669): Tense overhead hover searching 6 tangled keys in dark corner
    startFrame: 1599,
    endFrame: 1669,
    fromPos: [1.05, 5.1, 3.9],
    toPos: [1.55, 4.5, 3.1],
    fromTarget: [1.35, 1.15, 0],
    toTarget: [1.35, 1.15, 0],
    rollDeg: 3.4,
    shake: 0.045,
    fov: 40,
  },
  {
    // Beat 20 (1669..1760): Clean crash push-in on parallel clarity cluster
    startFrame: 1669,
    endFrame: 1760,
    fromPos: [-1.5, 2.75, 6.6],
    toPos: [-1.35, 2.25, 4.75],
    fromTarget: [-1.35, 1.15, 0],
    toTarget: [-1.35, 1.15, 0],
    fov: 36,
    easing: 'crashIn',
  },
  {
    // Beat 21 (1760..1836): Anxious orbiting pull-back over 6 shadowed escape keys
    startFrame: 1760,
    endFrame: 1836,
    fromPos: [1.35, 2.5, 5.5],
    toPos: [0.15, 3.9, 8.9],
    fromTarget: [1.35, 1.15, 0],
    toTarget: [0.2, 1.15, 0],
    shake: 0.042,
    fov: 43,
    easing: 'expoOut',
  },

  // WORLD 4: ESCAPE DOORWAY OF HOPE & 5-OBJECT CHALLENGE (1836..2237)
  {
    // Beat 22 (1836..1940): Dramatic crash dolly toward stone pedestal & blazing exit doorway
    startFrame: 1836,
    endFrame: 1940,
    fromPos: [0.0, 3.0, 11.2],
    toPos: [0.0, 2.6, 7.3],
    fromTarget: [0, 2.2, 0],
    toTarget: [0, 2.2, 0],
    fov: 42,
    easing: 'crashIn',
  },
  {
    // Beat 23 (1940..2027): Smooth orbit around the 5 challenge objects framed against doorway light
    startFrame: 1940,
    endFrame: 2027,
    fromPos: [-1.15, 2.6, 7.1],
    toPos: [1.15, 2.7, 7.0],
    fromTarget: [0, 2.15, 0],
    toTarget: [0, 2.15, 0],
    fov: 40,
  },
  {
    // Beat 24 (2027..2103): Forward push past pedestal directly toward the escape doorway
    startFrame: 2027,
    endFrame: 2103,
    fromPos: [0.65, 2.75, 6.8],
    toPos: [0.0, 3.0, 4.6],
    fromTarget: [0, 2.6, -3.5],
    toTarget: [0, 2.8, -3.5],
    fov: 42,
    easing: 'expoOut',
  },
  {
    // Beat 25 (2103..2237): Majestic crane pull-back bathed in doorway light
    startFrame: 2103,
    endFrame: 2237,
    fromPos: [0.0, 2.95, 4.8],
    toPos: [0.0, 3.85, 8.9],
    fromTarget: [0, 2.9, -3.5],
    toTarget: [0, 3.0, -3.5],
    fov: 44,
    easing: 'expoOut',
  },
];

export function getMoodForFrame(frame: number): MoodPreset {
  if (frame < 545) {
    // Night Highway Ambush: heavy storm fog + twin headlights + red predator strobe
    const isSwarm = (frame >= 170 && frame < 363) || frame >= 459;
    return {
      skyTop: '#04060C',
      skyBottom: isSwarm ? '#1A0B0E' : '#121C2D',
      fogColor: isSwarm ? '#100709' : '#0B111E',
      fogNear: 6.5,
      fogFar: 24,
      hemiSky: isSwarm ? '#3E1B20' : '#405675',
      hemiGround: '#05070B',
      hemiIntensity: isSwarm ? 0.42 : 0.68,
      keyColor: isSwarm ? '#F59E0B' : '#FDE68A',
      keyIntensity: isSwarm ? 1.15 : 1.65,
      rimColor: isSwarm ? '#EF4444' : '#10B981',
      rimIntensity: isSwarm ? 1.55 : 0.95,
      dustColor: isSwarm ? '#FCA5A5' : '#FDE68A',
      flashRed: isSwarm,
    };
  }
  if (frame < 1233) {
    // Fighter Jet Cockpit Command Bunker: green AI lock vs crimson overload strobe
    const isOverload = frame >= 893;
    return {
      skyTop: '#030508',
      skyBottom: isOverload ? '#1B080A' : '#0B1822',
      fogColor: isOverload ? '#120608' : '#08121B',
      fogNear: 5.5,
      fogFar: 22,
      hemiSky: isOverload ? '#451216' : '#1E3A4C',
      hemiGround: '#040609',
      hemiIntensity: isOverload ? 0.36 : 0.58,
      keyColor: isOverload ? '#F97316' : '#D1FAE5',
      keyIntensity: isOverload ? 1.05 : 1.55,
      rimColor: isOverload ? '#EF4444' : '#10B981',
      rimIntensity: isOverload ? 1.65 : 1.15,
      dustColor: isOverload ? '#F87171' : '#6EE7B7',
      flashRed: isOverload,
    };
  }
  if (frame < 1836) {
    // High-stakes Escape Room Table: warm grab-clarity vs shadowed delay
    const isDelay = (frame >= 1428 && frame < 1519) || (frame >= 1599 && frame < 1669) || frame >= 1760;
    return {
      skyTop: '#080605',
      skyBottom: isDelay ? '#1F0F0E' : '#211912',
      fogColor: isDelay ? '#150B0A' : '#120E0B',
      fogNear: 7.5,
      fogFar: 25,
      hemiSky: isDelay ? '#4B2421' : '#66503B',
      hemiGround: '#090706',
      hemiIntensity: isDelay ? 0.45 : 0.68,
      keyColor: isDelay ? '#FDBA74' : '#FFF0C9',
      keyIntensity: isDelay ? 1.15 : 1.65,
      rimColor: isDelay ? '#DC2626' : '#FF7A00',
      rimIntensity: isDelay ? 1.25 : 0.85,
      dustColor: isDelay ? '#FCA5A5' : '#FDE68A',
      flashRed: isDelay,
    };
  }
  // Escape Doorway of Hope
  return {
    skyTop: '#08090C',
    skyBottom: '#2B2214',
    fogColor: '#15120D',
    fogNear: 9,
    fogFar: 30,
    hemiSky: '#756042',
    hemiGround: '#08090C',
    hemiIntensity: 0.72,
    keyColor: '#FFF5D6',
    keyIntensity: 1.75,
    rimColor: '#FF8A1E',
    rimIntensity: 1.25,
    dustColor: '#FEF3C7',
    flashRed: false,
  };
}

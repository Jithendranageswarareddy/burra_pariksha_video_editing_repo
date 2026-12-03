import type {CameraShot, MoodPreset} from '../components/ThreeStage';

// 25 camera shots mapped 1:1 to 05_storyboard_25beats.json frames
export const SHOTS_25BEATS: CameraShot[] = [
  // WORLD 1: TWILIGHT HIGHWAY AMBUSH (0..545)
  {
    // Beat 1 (0..86): Slow low-angle crane-up through grass bokeh toward power lines
    startFrame: 0,
    endFrame: 86,
    fromPos: [0.35, 1.35, 11.8],
    toPos: [0.0, 3.6, 10.6],
    fromTarget: [0, 3.8, 0],
    toTarget: [0, 5.1, 0],
    fov: 44,
  },
  {
    // Beat 2 (86..170): Smooth dolly push-in on upper wire with 3 sunlit birds
    startFrame: 86,
    endFrame: 170,
    fromPos: [-0.9, 5.1, 9.2],
    toPos: [0.35, 5.35, 7.6],
    fromTarget: [0, 5.45, 0],
    toTarget: [0, 5.45, 0],
    fov: 40,
  },
  {
    // Beat 3 (170..266): Sudden snap-zoom out + Dutch tilt as 8 crows swarm lower wire
    startFrame: 170,
    endFrame: 266,
    fromPos: [0.2, 4.3, 8.6],
    toPos: [-0.35, 4.15, 11.4],
    fromTarget: [0, 4.25, 0],
    toTarget: [0, 4.25, 0],
    rollDeg: -4.2,
    shake: 0.045,
    fov: 44,
  },
  {
    // Beat 4 (266..363): Anxious lateral tracking pan following flashlight beam across 8 birds
    startFrame: 266,
    endFrame: 363,
    fromPos: [-1.45, 4.25, 7.8],
    toPos: [1.45, 4.3, 7.8],
    fromTarget: [-1.35, 4.2, 0],
    toTarget: [1.35, 4.2, 0],
    shake: 0.032,
    fov: 38,
  },
  {
    // Beat 5 (363..459): Extreme macro orbit close-up on the 3 golden birds
    startFrame: 363,
    endFrame: 459,
    fromPos: [-0.85, 5.65, 6.2],
    toPos: [0.95, 5.75, 6.1],
    fromTarget: [0, 5.45, 0],
    toTarget: [0, 5.45, 0],
    fov: 36,
  },
  {
    // Beat 6 (459..545): Low-angle slow push-in looking up at 8 menacing crow silhouettes
    startFrame: 459,
    endFrame: 545,
    fromPos: [0.0, 2.3, 10.2],
    toPos: [0.15, 2.85, 8.2],
    fromTarget: [0, 4.35, 0],
    toTarget: [0, 4.35, 0],
    rollDeg: 2.5,
    shake: 0.038,
    fov: 44,
  },

  // WORLD 2: UNDERGROUND BRAIN BUNKER (545..1233)
  {
    // Beat 7 (545..637): Overhead-to-eye-level crane dive into bunker chamber
    startFrame: 545,
    endFrame: 637,
    fromPos: [0.0, 7.8, 11.0],
    toPos: [0.4, 3.3, 8.8],
    fromTarget: [0, 1.4, 0],
    toTarget: [0, 1.8, 0],
    fov: 44,
  },
  {
    // Beat 8 (637..741): Smooth orbit around 4 glowing orbs in wide beam
    startFrame: 637,
    endFrame: 741,
    fromPos: [-1.9, 2.7, 7.8],
    toPos: [1.8, 2.85, 7.6],
    fromTarget: [0, 1.9, 0],
    toTarget: [0, 1.9, 0],
    fov: 40,
  },
  {
    // Beat 9 (741..813): Slow dolly push-in on locking resonance rings
    startFrame: 741,
    endFrame: 813,
    fromPos: [0.3, 2.6, 8.2],
    toPos: [0.0, 2.2, 6.4],
    fromTarget: [0, 1.9, 0],
    toTarget: [0, 1.9, 0],
    fov: 38,
  },
  {
    // Beat 10 (813..893): First-person steady center gaze glide (zero eye movement)
    startFrame: 813,
    endFrame: 893,
    fromPos: [0.0, 2.0, 6.6],
    toPos: [0.0, 2.0, 5.3],
    fromTarget: [0, 1.9, 0],
    toTarget: [0, 1.9, 0],
    fov: 38,
  },
  {
    // Beat 11 (893..981): Whip-tilt & impact shake as 5th dark orb slams down
    startFrame: 893,
    endFrame: 981,
    fromPos: [0.0, 2.5, 6.5],
    toPos: [-0.4, 2.9, 9.6],
    fromTarget: [0, 1.9, 0],
    toTarget: [0, 1.6, 0],
    rollDeg: -4.8,
    shake: 0.065,
    fov: 44,
  },
  {
    // Beat 12 (981..1067): Tight tracking pan across 6 orbs in narrow serial beam (1->3)
    startFrame: 981,
    endFrame: 1067,
    fromPos: [-1.5, 2.3, 6.8],
    toPos: [-0.1, 2.25, 6.7],
    fromTarget: [-1.4, 1.75, 0],
    toTarget: [0.0, 1.75, 0],
    shake: 0.025,
    fov: 38,
  },
  {
    // Beat 13 (1067..1157): Rapid stepped POV darting across orbs (4->6)
    startFrame: 1067,
    endFrame: 1157,
    fromPos: [0.0, 2.2, 6.4],
    toPos: [1.55, 2.3, 6.6],
    fromTarget: [0.1, 1.75, 0],
    toTarget: [1.45, 1.75, 0],
    shake: 0.036,
    fov: 36,
  },
  {
    // Beat 14 (1157..1233): Slow high-angle crane pull-back over shadowy bunker
    startFrame: 1157,
    endFrame: 1233,
    fromPos: [0.8, 3.1, 7.6],
    toPos: [0.0, 5.2, 10.8],
    fromTarget: [0, 1.6, 0],
    toTarget: [0, 1.5, 0],
    fov: 44,
  },

  // WORLD 3: HUMAN KITCHEN TABLE & KEYS TRAY (1233..1836)
  {
    // Beat 15 (1233..1314): Smooth crane-down onto dark oak table bathed in window shaft
    startFrame: 1233,
    endFrame: 1314,
    fromPos: [0.0, 6.8, 10.2],
    toPos: [-0.3, 3.6, 8.2],
    fromTarget: [0, 1.2, 0],
    toTarget: [-0.8, 1.1, 0],
    fov: 42,
  },
  {
    // Beat 16 (1314..1428): 3/4 push-in onto left plate with 3 warm eggs
    startFrame: 1314,
    endFrame: 1428,
    fromPos: [-1.5, 3.3, 7.2],
    toPos: [-1.25, 2.75, 5.4],
    fromTarget: [-1.35, 1.15, 0],
    toTarget: [-1.35, 1.15, 0],
    fov: 38,
  },
  {
    // Beat 17 (1428..1519): Lateral pan into shadowy right plate with 7 eggs
    startFrame: 1428,
    endFrame: 1519,
    fromPos: [-0.4, 2.9, 6.2],
    toPos: [1.4, 3.0, 6.4],
    fromTarget: [0.1, 1.15, 0],
    toTarget: [1.35, 1.15, 0],
    shake: 0.025,
    fov: 38,
  },
  {
    // Beat 18 (1519..1599): Fast walk-by dolly past sunlit entryway tray with 2 brass keys
    startFrame: 1519,
    endFrame: 1599,
    fromPos: [-2.2, 3.4, 6.4],
    toPos: [-0.9, 2.9, 5.4],
    fromTarget: [-1.35, 1.15, 0],
    toTarget: [-1.35, 1.15, 0],
    fov: 38,
  },
  {
    // Beat 19 (1599..1669): Overhead bird's-eye hover + circular search over 6 dim keys
    startFrame: 1599,
    endFrame: 1669,
    fromPos: [1.1, 4.9, 3.8],
    toPos: [1.5, 4.6, 3.4],
    fromTarget: [1.35, 1.15, 0],
    toTarget: [1.35, 1.15, 0],
    shake: 0.02,
    fov: 40,
  },
  {
    // Beat 20 (1669..1760): Smooth push-in on 3 clear sunlit items (parallel clarity)
    startFrame: 1669,
    endFrame: 1760,
    fromPos: [-1.45, 2.7, 6.4],
    toPos: [-1.35, 2.3, 4.9],
    fromTarget: [-1.35, 1.15, 0],
    toTarget: [-1.35, 1.15, 0],
    fov: 36,
  },
  {
    // Beat 21 (1760..1836): Slow orbiting pull-back from 6 shadowed items (serial)
    startFrame: 1760,
    endFrame: 1836,
    fromPos: [1.35, 2.6, 5.8],
    toPos: [0.2, 3.8, 8.8],
    fromTarget: [1.35, 1.15, 0],
    toTarget: [0.2, 1.15, 0],
    fov: 42,
  },

  // WORLD 4: DOORWAY OF HOPE & 5-OBJECT CHALLENGE (1836..2237)
  {
    // Beat 22 (1836..1940): Dramatic steady push-in toward dark pedestal & blazing doorway
    startFrame: 1836,
    endFrame: 1940,
    fromPos: [0.0, 2.9, 10.6],
    toPos: [0.0, 2.65, 7.6],
    fromTarget: [0, 2.2, 0],
    toTarget: [0, 2.2, 0],
    fov: 42,
  },
  {
    // Beat 23 (1940..2027): Gentle orbit around the 5 challenge silhouettes in doorway rays
    startFrame: 1940,
    endFrame: 2027,
    fromPos: [-1.1, 2.6, 7.2],
    toPos: [1.1, 2.7, 7.1],
    fromTarget: [0, 2.15, 0],
    toTarget: [0, 2.15, 0],
    fov: 40,
  },
  {
    // Beat 24 (2027..2103): Tracking glide past pedestal toward open doorway light
    startFrame: 2027,
    endFrame: 2103,
    fromPos: [0.7, 2.75, 6.8],
    toPos: [0.0, 3.05, 4.8],
    fromTarget: [0, 2.6, -3.5],
    toTarget: [0, 2.8, -3.5],
    fov: 42,
  },
  {
    // Beat 25 (2103..2237): Majestic pull-back crane rise into radiant hope doorway
    startFrame: 2103,
    endFrame: 2237,
    fromPos: [0.0, 2.95, 5.0],
    toPos: [0.0, 3.8, 8.8],
    fromTarget: [0, 2.9, -3.5],
    toTarget: [0, 3.0, -3.5],
    fov: 44,
  },
];

export function getMoodForFrame(frame: number): MoodPreset {
  if (frame < 545) {
    // Twilight Highway Ambush: dark overcast dusk -> amber headlights vs predator shadow
    const isSwarm = (frame >= 170 && frame < 363) || frame >= 459;
    return {
      skyTop: '#060911',
      skyBottom: isSwarm ? '#1A1112' : '#162032',
      fogColor: isSwarm ? '#120C0E' : '#0F1624',
      fogNear: 9,
      fogFar: 32,
      hemiSky: isSwarm ? '#3B2629' : '#41536E',
      hemiGround: '#080B10',
      hemiIntensity: isSwarm ? 0.45 : 0.72,
      keyColor: isSwarm ? '#F59E0B' : '#FDE68A',
      keyIntensity: isSwarm ? 1.15 : 1.55,
      rimColor: isSwarm ? '#DC2626' : '#FF7A00',
      rimIntensity: isSwarm ? 1.25 : 0.9,
      dustColor: isSwarm ? '#FCA5A5' : '#FCD34D',
    };
  }
  if (frame < 1233) {
    // Underground Brain Bunker
    const isOverload = frame >= 893;
    return {
      skyTop: '#05070B',
      skyBottom: isOverload ? '#160B0D' : '#101826',
      fogColor: isOverload ? '#11080A' : '#0B101B',
      fogNear: 7,
      fogFar: 28,
      hemiSky: isOverload ? '#3B181A' : '#2C3D55',
      hemiGround: '#06080C',
      hemiIntensity: isOverload ? 0.38 : 0.62,
      keyColor: isOverload ? '#EA580C' : '#FBBF24',
      keyIntensity: isOverload ? 1.05 : 1.5,
      rimColor: isOverload ? '#EF4444' : '#38BDF8',
      rimIntensity: isOverload ? 1.35 : 0.85,
      dustColor: isOverload ? '#F87171' : '#FDE68A',
    };
  }
  if (frame < 1836) {
    // Grounded Human Table & Keys (earthy warm morning shaft vs deep room shadow)
    return {
      skyTop: '#0D0B09',
      skyBottom: '#1F1914',
      fogColor: '#14100D',
      fogNear: 10,
      fogFar: 30,
      hemiSky: '#5C4A38',
      hemiGround: '#100C09',
      hemiIntensity: 0.68,
      keyColor: '#FFE8B8',
      keyIntensity: 1.55,
      rimColor: '#FF7A00',
      rimIntensity: 0.78,
      dustColor: '#FDE68A',
    };
  }
  // Concrete Chamber Opening Into Blazing Hope Doorway
  return {
    skyTop: '#0A0B0E',
    skyBottom: '#2A2216',
    fogColor: '#16130F',
    fogNear: 11,
    fogFar: 34,
    hemiSky: '#6E5A3F',
    hemiGround: '#090A0D',
    hemiIntensity: 0.72,
    keyColor: '#FFF3D1',
    keyIntensity: 1.65,
    rimColor: '#FF9F2E',
    rimIntensity: 1.15,
    dustColor: '#FEF3C7',
  };
}

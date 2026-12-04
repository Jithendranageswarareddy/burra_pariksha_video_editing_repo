import storyboard from '../../../../project/storyboard.json';
import type {CameraShot, MoodPreset} from '../components/ThreeStage';

const FPS = storyboard.fps;

export const STORYBOARD_SHOTS: CameraShot[] = storyboard.shots.map((s) => {
  const c = s.camera;
  const isCrash = c.type.includes('crash') || c.type.includes('whip');
  const isSlow = c.type.includes('orbit') || c.type.includes('glide');
  const highTension =
    s.id === 3 || s.id === 4 || s.id === 6 || s.id === 13 || s.id === 14 || s.id === 15 || s.id === 19 || s.id === 21 || s.id === 23;
  return {
    startFrame: Math.round(s.t_start * FPS),
    endFrame: Math.round(s.t_end * FPS),
    fromPos: c.pos_start as [number, number, number],
    toPos: c.pos_end as [number, number, number],
    fromTarget: c.lookat_start as [number, number, number],
    toTarget: c.lookat_end as [number, number, number],
    fov: c.fov_start,
    fovEnd: c.fov_end,
    rollDeg: s.id === 3 ? -4.5 : s.id === 13 ? -5.5 : s.id === 6 ? 2.5 : 0,
    shake: highTension ? 0.045 : 0.0,
    easing: isCrash ? 'crashIn' : isSlow ? 'quad' : 'expoOut',
  };
});

export function getActiveShotMeta(frame: number) {
  const t = frame / FPS;
  return (
    storyboard.shots.find((s) => t >= s.t_start && t < s.t_end) ??
    storyboard.shots[storyboard.shots.length - 1]
  );
}

export function getStoryboardMood(frame: number): MoodPreset {
  const t = frame / FPS;
  if (t < 18.167) {
    const isSwarm = (t >= 5.667 && t < 12.1) || t >= 15.3;
    return {
      skyTop: '#060910',
      skyBottom: isSwarm ? '#1D1114' : '#182436',
      fogColor: isSwarm ? '#110A0C' : '#0E1522',
      fogNear: 7.5,
      fogFar: 28,
      hemiSky: isSwarm ? '#43252A' : '#4A5F7A',
      hemiGround: '#07090E',
      hemiIntensity: isSwarm ? 0.45 : 0.68,
      keyColor: isSwarm ? '#F59E0B' : '#FDE68A',
      keyIntensity: isSwarm ? 1.2 : 1.6,
      rimColor: isSwarm ? '#DC2626' : '#FF7A00',
      rimIntensity: isSwarm ? 1.35 : 0.95,
      dustColor: isSwarm ? '#FCA5A5' : '#FCD34D',
      flashRed: isSwarm,
    };
  }
  if (t < 41.1) {
    const isOverload = t >= 29.767;
    return {
      skyTop: '#05070B',
      skyBottom: isOverload ? '#1B0B0D' : '#111924',
      fogColor: isOverload ? '#120809' : '#0C1119',
      fogNear: 6.5,
      fogFar: 25,
      hemiSky: isOverload ? '#45181C' : '#2C3F54',
      hemiGround: '#06070A',
      hemiIntensity: isOverload ? 0.42 : 0.65,
      keyColor: isOverload ? '#F97316' : '#FBBF24',
      keyIntensity: isOverload ? 1.15 : 1.55,
      rimColor: isOverload ? '#EF4444' : '#FF7A00',
      rimIntensity: isOverload ? 1.45 : 0.95,
      dustColor: isOverload ? '#F87171' : '#FDE68A',
      flashRed: isOverload,
    };
  }
  const isExit = t >= 61.2;
  return {
    skyTop: isExit ? '#0B0D12' : '#0A0908',
    skyBottom: isExit ? '#382B18' : '#241B14',
    fogColor: isExit ? '#1B1610' : '#14100D',
    fogNear: 8.5,
    fogFar: 32,
    hemiSky: isExit ? '#826C4B' : '#5E4B38',
    hemiGround: '#090807',
    hemiIntensity: isExit ? 0.78 : 0.64,
    keyColor: '#FFF3D1',
    keyIntensity: isExit ? 1.75 : 1.5,
    rimColor: '#FF7A00',
    rimIntensity: 1.05,
    dustColor: '#FEF3C7',
    flashRed: false,
  };
}

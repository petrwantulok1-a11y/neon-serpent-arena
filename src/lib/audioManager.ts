/**
 * Audio manager for game sounds
 */

let audioCtx: AudioContext | null = null;
let boostSoundActive = false;
let boostSoundNode: OscillatorNode | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq: number, type: OscillatorType, duration: number, vol = 0.1): void {
  const ctx = getAudioContext();
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    console.error('Audio error:', e);
  }
}

export const sounds = {
  shoot: () => playTone(150, 'square', 0.05),
  lick: () => playTone(600, 'triangle', 0.15),
  coin: () => playTone(1200, 'sine', 0.1),
  powerUp: () => playTone(800, 'sine', 0.3),
  morph: () => playTone(300, 'sawtooth', 0.5),
  hit: () => playTone(100, 'sawtooth', 0.1, 0.2),
  crash: () => playTone(80, 'square', 0.3, 0.3),
  lickHit: () => playTone(900, 'sine', 0.1, 0.2),
};

export function startBoostSound(): void {
  if (boostSoundActive) return;
  const ctx = getAudioContext();
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, ctx.currentTime);
    gain.gain.value = 0.05;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    boostSoundNode = osc;
    boostSoundActive = true;
  } catch (e) {
    console.error('Boost sound error:', e);
  }
}

export function stopBoostSound(): void {
  if (boostSoundActive && boostSoundNode) {
    try {
      boostSoundNode.stop();
    } catch (e) {
      // Ignore
    }
    boostSoundActive = false;
    boostSoundNode = null;
  }
}

export function initAudio(): void {
  getAudioContext();
}

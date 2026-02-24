let audioCtx: AudioContext | null = null;
let crowdSource: AudioBufferSourceNode | null = null;
let crowdGain: GainNode | null = null;
let isCrowdPlaying = false;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function createBuffer(duration: number, sampleRate: number): AudioBuffer {
  const ctx = getAudioContext();
  return ctx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
}

// Synthesize a kick/thud sound
export function playKick(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Low thud
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.15);

    gain.gain.setValueAtTime(0.8, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.start(now);
    osc.stop(now + 0.25);

    // Noise burst for leather impact
    const bufferSize = Math.floor(ctx.sampleRate * 0.08);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.4, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    noiseSource.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noiseSource.start(now);
  } catch (e) {
    // Silently fail if audio not available
  }
}

// Crowd cheer
export function playCheer(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const duration = 1.5;

    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const t = i / ctx.sampleRate;
      const envelope = t < 0.1 ? t / 0.1 : t > 1.2 ? (duration - t) / 0.3 : 1;
      data[i] = (Math.random() * 2 - 1) * envelope * 0.3;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1200;
    filter.Q.value = 0.5;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.6, now);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
  } catch (e) {}
}

// Crowd groan
export function playGroan(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const duration = 1.0;

    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const t = i / ctx.sampleRate;
      const envelope = t < 0.05 ? t / 0.05 : t > 0.7 ? (duration - t) / 0.3 : 1;
      data[i] = (Math.random() * 2 - 1) * envelope * 0.25;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 600;
    filter.Q.value = 0.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.4, now);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
  } catch (e) {}
}

// Goalkeeper dive sound
export function playDive(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Whoosh sound
    const bufferSize = Math.floor(ctx.sampleRate * 0.3);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      data[i] = (Math.random() * 2 - 1) * Math.sin(t * Math.PI) * 0.5;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 800;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
  } catch (e) {}
}

// Celebration sound
export function playCelebration(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Play ascending notes
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'square';
      osc.frequency.value = freq;

      const t = now + i * 0.12;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.15, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

      osc.start(t);
      osc.stop(t + 0.25);
    });

    // Crowd cheer
    setTimeout(() => playCheer(), 300);
  } catch (e) {}
}

// Crowd ambient loop
export function startCrowdAmbient(): void {
  if (isCrowdPlaying) return;
  try {
    const ctx = getAudioContext();
    isCrowdPlaying = true;

    const createCrowdLoop = () => {
      if (!isCrowdPlaying) return;
      const duration = 3;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);

      for (let ch = 0; ch < 2; ch++) {
        const data = buffer.getChannelData(ch);
        for (let i = 0; i < bufferSize; i++) {
          const t = i / ctx.sampleRate;
          const wave = Math.sin(t * 2.5) * 0.3 + Math.sin(t * 7.3) * 0.1;
          data[i] = (Math.random() * 2 - 1) * 0.15 + wave * 0.05;
        }
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 800;
      filter.Q.value = 0.3;

      crowdGain = ctx.createGain();
      crowdGain.gain.value = 0.12;

      source.connect(filter);
      filter.connect(crowdGain);
      crowdGain.connect(ctx.destination);

      source.start(ctx.currentTime);
      source.onended = createCrowdLoop;
      crowdSource = source;
    };

    createCrowdLoop();
  } catch (e) {}
}

export function stopCrowdAmbient(): void {
  isCrowdPlaying = false;
  try {
    if (crowdSource) {
      crowdSource.onended = null;
      crowdSource.stop();
      crowdSource = null;
    }
  } catch (e) {}
}

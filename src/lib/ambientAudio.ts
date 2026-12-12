export type AudioPreset = 'synth' | 'pulse' | 'rain';

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private activeNodes: AudioNode[] = [];
  private activeTimers: number[] = [];
  private isPlaying = false;
  private currentPreset: AudioPreset = 'synth';

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.82;

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private clearActiveSource(): void {
    for (const timer of this.activeTimers) {
      window.clearInterval(timer);
    }
    this.activeTimers = [];

    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
      } catch {
        // Already stopped
      }
      try {
        node.disconnect();
      } catch {
        // Already disconnected
      }
    }
    this.activeNodes = [];
  }

  private buildPreset(preset: AudioPreset): void {
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    this.clearActiveSource();

    const now = ctx.currentTime;

    if (preset === 'synth') {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(280, now);
      filter.Q.setValueAtTime(3.2, now);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.09, now);
      lfoGain.gain.setValueAtTime(140, now);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start(now);

      const frequencies = [36.71, 55.0, 73.42, 87.31, 110.0];
      const types: OscillatorType[] = ['sawtooth', 'triangle', 'sawtooth', 'sine', 'triangle'];
      const gains = [0.22, 0.14, 0.12, 0.08, 0.06];

      frequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = types[idx];
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime((idx - 2) * 6, now);
        oscGain.gain.setValueAtTime(gains[idx], now);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start(now);
        this.activeNodes.push(osc, oscGain);
      });

      filter.connect(this.masterGain);
      this.activeNodes.push(filter, lfo, lfoGain);
    } else if (preset === 'pulse') {
      const padFilter = ctx.createBiquadFilter();
      padFilter.type = 'lowpass';
      padFilter.frequency.setValueAtTime(220, now);

      const droneA = ctx.createOscillator();
      const droneB = ctx.createOscillator();
      const padGain = ctx.createGain();
      droneA.type = 'sawtooth';
      droneB.type = 'triangle';
      droneA.frequency.setValueAtTime(41.2, now);
      droneB.frequency.setValueAtTime(61.74, now);
      droneB.detune.setValueAtTime(5, now);
      padGain.gain.setValueAtTime(0.14, now);

      droneA.connect(padGain);
      droneB.connect(padGain);
      padGain.connect(padFilter);
      padFilter.connect(this.masterGain);

      droneA.start(now);
      droneB.start(now);
      this.activeNodes.push(droneA, droneB, padGain, padFilter);

      const triggerKick = () => {
        if (!this.ctx || !this.masterGain || !this.isPlaying) return;
        const t = this.ctx.currentTime;
        const kickOsc = this.ctx.createOscillator();
        const kickGain = this.ctx.createGain();
        kickOsc.type = 'sine';
        kickOsc.frequency.setValueAtTime(92, t);
        kickOsc.frequency.exponentialRampToValueAtTime(34, t + 0.18);
        kickGain.gain.setValueAtTime(0.36, t);
        kickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
        kickOsc.connect(kickGain);
        kickGain.connect(this.masterGain);
        kickOsc.start(t);
        kickOsc.stop(t + 0.45);
      };

      triggerKick();
      const intervalId = window.setInterval(triggerKick, 750);
      this.activeTimers.push(intervalId);
    } else {
      // Filtered nocturnal rain + subtle low sub hum
      const bufferSize = ctx.sampleRate * 3;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.96300 * b1 + white * 0.2965164;
        b2 = 0.57000 * b2 + white * 1.0526913;
        output[i] = (b0 + b1 + b2 + white * 0.1848) * 0.09;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(950, now);
      bandpass.Q.setValueAtTime(0.7, now);

      const rainGain = ctx.createGain();
      rainGain.gain.setValueAtTime(0.45, now);

      noise.connect(bandpass);
      bandpass.connect(rainGain);
      rainGain.connect(this.masterGain);
      noise.start(now);

      const humOsc = ctx.createOscillator();
      const humGain = ctx.createGain();
      humOsc.type = 'sine';
      humOsc.frequency.setValueAtTime(55, now);
      humGain.gain.setValueAtTime(0.09, now);
      humOsc.connect(humGain);
      humGain.connect(this.masterGain);
      humOsc.start(now);

      this.activeNodes.push(noise, bandpass, rainGain, humOsc, humGain);
    }
  }

  public async start(preset: AudioPreset = this.currentPreset): Promise<void> {
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    this.currentPreset = preset;
    this.isPlaying = true;
    this.buildPreset(preset);

    if (this.masterGain) {
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.28, now + 0.55);
    }
  }

  public stop(): void {
    this.isPlaying = false;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    window.setTimeout(() => {
      if (!this.isPlaying) {
        this.clearActiveSource();
      }
    }, 280);
  }

  public async setPreset(preset: AudioPreset): Promise<void> {
    this.currentPreset = preset;
    if (this.isPlaying) {
      await this.start(preset);
    }
  }

  public getFrequencyBars(count: number): number[] {
    if (!this.analyser || !this.isPlaying) {
      return new Array(count).fill(0.12);
    }
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    const bars: number[] = [];
    for (let i = 0; i < count; i++) {
      const idx = Math.min(data.length - 1, Math.floor((i / count) * (data.length * 0.65)));
      bars.push(Math.max(0.14, data[idx] / 255));
    }
    return bars;
  }
}

export const ambientAudio = new AmbientAudioEngine();

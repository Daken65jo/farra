import { storageAdapter } from '../storage/storageAdapter';

/**
 * 100% Non-Musical Procedural Web Audio SFX Engine.
 * Zero audio files, zero oscillators, zero musical pitches/instruments.
 * Exclusively uses a white-noise AudioBuffer shaped by BiquadFilterNode, GainNode, and StereoPannerNode.
 */

interface NavigatorWithAudioSession extends Navigator {
  audioSession?: {
    type: string;
  };
}

class NonMusicalSfxEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted: boolean;
  private tickToggle = false;
  private audioSessionConfigured = false;

  constructor() {
    this.muted = storageAdapter.loadPreferencesSync().muted;
  }

  private configureIosAudioSession(): void {
    if (this.audioSessionConfigured) return;
    this.audioSessionConfigured = true;
    try {
      if (typeof navigator !== 'undefined' && 'audioSession' in navigator) {
        const nav = navigator as NavigatorWithAudioSession;
        if (nav.audioSession) {
          nav.audioSession.type = 'playback';
        }
      }
    } catch {
      // Non-iOS or unsupported audioSession API
    }
  }

  private getContext(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;

    this.configureIosAudioSession();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {
        // Autoplay policy will resume on next user gesture
      });
    }

    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const durationSec = 1.0;
    const frameCount = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, frameCount, ctx.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      channel[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  /** Must be called from a user gesture to unlock AudioContext cleanly on mobile browsers. */
  unlock(): void {
    this.getContext();
  }

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    void storageAdapter.savePreferences({ muted: nextMuted });
  }

  toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  private scheduleNoiseBurst(options: {
    startTime: number;
    durationSec: number;
    filterType: BiquadFilterType;
    frequencyHz: number;
    endFrequencyHz?: number;
    q?: number;
    peakGain: number;
    pan?: number;
  }): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const {
      startTime,
      durationSec,
      filterType,
      frequencyHz,
      endFrequencyHz,
      q = 1,
      peakGain,
      pan,
    } = options;

    const source = ctx.createBufferSource();
    source.buffer = this.getNoiseBuffer(ctx);
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(frequencyHz, startTime);
    if (endFrequencyHz !== undefined) {
      filter.frequency.exponentialRampToValueAtTime(
        Math.max(20, endFrequencyHz),
        startTime + durationSec,
      );
    }
    filter.Q.setValueAtTime(q, startTime);

    const gain = ctx.createGain();
    const attack = Math.min(0.004, durationSec * 0.2);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    source.connect(filter);
    filter.connect(gain);

    if (pan !== undefined && typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), startTime);
      gain.connect(panner);
      panner.connect(ctx.destination);
    } else {
      gain.connect(ctx.destination);
    }

    const randomOffset = Math.random() * 0.5;
    source.start(startTime, randomOffset);
    source.stop(startTime + durationSec + 0.01);
  }

  /** Mechanical Click: 20ms bandpass 2000Hz Q=2.2 */
  playClick(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    this.scheduleNoiseBurst({
      startTime: ctx.currentTime,
      durationSec: 0.02,
      filterType: 'bandpass',
      frequencyHz: 2000,
      q: 2.2,
      peakGain: 0.28,
    });
  }

  /**
   * Clockwork Tick: 25ms bandpass 1300/950Hz Q=6.0.
   * For last 5s countdown; when remainingSec <= 2, triggers an extra tick at +0.5s for acceleration.
   */
  playTick(remainingSec?: number): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freq1 = this.tickToggle ? 1300 : 950;
    this.tickToggle = !this.tickToggle;

    this.scheduleNoiseBurst({
      startTime: now,
      durationSec: 0.025,
      filterType: 'bandpass',
      frequencyHz: freq1,
      q: 6.0,
      peakGain: 0.24,
    });

    // Accelerate every 0.5s in the final 2 seconds
    if (typeof remainingSec === 'number' && remainingSec <= 2 && remainingSec > 0) {
      const freq2 = this.tickToggle ? 1300 : 950;
      this.tickToggle = !this.tickToggle;
      this.scheduleNoiseBurst({
        startTime: now + 0.5,
        durationSec: 0.025,
        filterType: 'bandpass',
        frequencyHz: freq2,
        q: 6.0,
        peakGain: 0.28,
      });
    }
  }

  /** Crisp Double Pop (correct answer): two 45ms bandpass sweeps 700->1600Hz separated by 65ms */
  playCorrect(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    this.scheduleNoiseBurst({
      startTime: now,
      durationSec: 0.045,
      filterType: 'bandpass',
      frequencyHz: 700,
      endFrequencyHz: 1600,
      q: 3.0,
      peakGain: 0.32,
    });

    this.scheduleNoiseBurst({
      startTime: now + 0.065,
      durationSec: 0.045,
      filterType: 'bandpass',
      frequencyHz: 700,
      endFrequencyHz: 1600,
      q: 3.0,
      peakGain: 0.36,
    });
  }

  /** Soft Low Thud (wrong/timeout): 200ms lowpass 220Hz */
  playWrong(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    this.scheduleNoiseBurst({
      startTime: ctx.currentTime,
      durationSec: 0.2,
      filterType: 'lowpass',
      frequencyHz: 220,
      q: 1.0,
      peakGain: 0.38,
    });
  }

  /**
   * Synthetic Room Applause (win):
   * 40 overlapping 18-35ms bandpass 900-2100Hz bursts with StereoPannerNode -0.7..+0.7 over 2.2s.
   */
  playApplause(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const totalBursts = 40;
    const spanSec = 2.2;

    for (let i = 0; i < totalBursts; i++) {
      const progress = i / totalBursts;
      const jitter = (Math.random() - 0.5) * 0.09;
      const startTime = now + Math.max(0, progress * (spanSec - 0.04) + jitter);
      const durationSec = 0.018 + Math.random() * 0.017; // 18-35ms
      const frequencyHz = 900 + Math.random() * 1200; // 900-2100Hz
      const pan = -0.7 + Math.random() * 1.4; // -0.7..+0.7

      // Natural swell and fade envelope across the 2.2s applause
      const envelope =
        progress < 0.15
          ? 0.5 + (progress / 0.15) * 0.5
          : progress > 0.72
            ? Math.max(0.15, 1 - (progress - 0.72) / 0.28)
            : 1.0;

      this.scheduleNoiseBurst({
        startTime,
        durationSec,
        filterType: 'bandpass',
        frequencyHz,
        q: 1.8 + Math.random() * 1.2,
        peakGain: (0.14 + Math.random() * 0.1) * envelope,
        pan,
      });
    }
  }
}

export const sfx = new NonMusicalSfxEngine();

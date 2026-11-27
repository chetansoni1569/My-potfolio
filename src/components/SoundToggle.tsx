import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

class MagicalAudioEngine {
  private ctx: AudioContext | null = null;
  private ambientGain: GainNode | null = null;
  private isRunning: boolean = false;
  private oscillators: OscillatorNode[] = [];

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  startAmbience() {
    this.initContext();
    if (!this.ctx || this.isRunning) return;
    this.isRunning = true;

    // Create master ambient gain node with gentle ramp-up
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.ambientGain.gain.exponentialRampToValueAtTime(0.05, this.ctx.currentTime + 3);
    this.ambientGain.connect(this.ctx.destination);

    // Warm mystical low-end drones (root D, fifth A, octave D)
    const freqs = [73.42, 110.0, 146.83, 220.0];
    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.ambientGain) return;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Low pass filter to keep it mysterious and dark
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, this.ctx.currentTime);

      oscGain.gain.setValueAtTime(0.03 / (idx + 1), this.ctx.currentTime);

      osc.connect(filter);
      filter.connect(oscGain);
      oscGain.connect(this.ambientGain);

      osc.start();
      this.oscillators.push(osc);
    });
  }

  stopAmbience() {
    if (!this.ctx || !this.ambientGain || !this.isRunning) return;
    this.ambientGain.gain.setValueAtTime(this.ambientGain.gain.value, this.ctx.currentTime);
    this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1);

    setTimeout(() => {
      this.oscillators.forEach(osc => {
        try { osc.stop(); osc.disconnect(); } catch {}
      });
      this.oscillators = [];
      this.isRunning = false;
    }, 1100);
  }

  playWandChime() {
    if (!this.isRunning || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      // High mystical sparkle arpeggio
      const notes = [880, 1046.5, 1318.51, 1567.98, 1760];
      const startNote = notes[Math.floor(Math.random() * notes.length)];
      osc.frequency.setValueAtTime(startNote, now);
      osc.frequency.exponentialRampToValueAtTime(startNote * 1.5, now + 0.2);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.4);
    } catch {}
  }

  playPageTurn() {
    if (!this.isRunning || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      // White noise buffer for gentle page shuffle sound
      const bufferSize = this.ctx.sampleRate * 0.15;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, now);
      filter.Q.setValueAtTime(1.5, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      whiteNoise.start(now);
    } catch {}
  }
}

export const magicalAudio = new MagicalAudioEngine();

export default function SoundToggle() {
  const [isMuted, setIsMuted] = useState(true);
  const audioInitializedRef = useRef(false);

  useEffect(() => {
    const handleWandInteraction = () => {
      if (!isMuted) {
        magicalAudio.playWandChime();
      }
    };

    const interactiveElements = document.querySelectorAll('button, a, .cursor-hover');
    interactiveElements.forEach((el) => {
      el.addEventListener('click', handleWandInteraction);
    });

    return () => {
      interactiveElements.forEach((el) => {
        el.removeEventListener('click', handleWandInteraction);
      });
    };
  }, [isMuted]);

  const toggleSound = () => {
    if (isMuted) {
      magicalAudio.startAmbience();
      audioInitializedRef.current = true;
      setIsMuted(false);
    } else {
      magicalAudio.stopAmbience();
      setIsMuted(true);
    }
  };

  return (
    <button
      onClick={toggleSound}
      className={`fixed bottom-6 right-6 z-[100] w-12 h-12 rounded-full glass-effect flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-hover ${
        !isMuted ? 'text-magical-glow border-accent/50 shadow-[0_0_20px_rgba(128,84,214,0.4)]' : 'text-secondary-text'
      }`}
      title={isMuted ? 'Enable magical audio ambience' : 'Mute audio'}
      aria-label={isMuted ? 'Enable magical sound' : 'Mute sound'}
    >
      {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} className="animate-pulse" />}
    </button>
  );
}

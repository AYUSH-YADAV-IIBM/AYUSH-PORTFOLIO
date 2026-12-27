import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Optional, subtle Web Audio ambient drone synth.
 * Disabled by default; activated only on explicit user interaction.
 */
export function useAmbientAudio() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);

  const stop = useCallback(() => {
    if (ctxRef.current && masterRef.current) {
      const now = ctxRef.current.currentTime;
      masterRef.current.gain.cancelScheduledValues(now);
      masterRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.35);
      setTimeout(() => {
        ctxRef.current?.close().catch(() => {});
        ctxRef.current = null;
        masterRef.current = null;
      }, 420);
    }
    setEnabled(false);
  }, []);

  const toggle = useCallback(() => {
    if (enabled) {
      stop();
      return;
    }
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1.0);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 320;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = 55; // A1 subtle sub

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.value = 110.25; // slight warmth

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.14;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 90;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(master);
      master.connect(ctx.destination);

      osc1.start();
      osc2.start();
      lfo.start();

      ctxRef.current = ctx;
      masterRef.current = master;
      setEnabled(true);
    } catch {
      setEnabled(false);
    }
  }, [enabled, stop]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return { enabled, toggle };
}

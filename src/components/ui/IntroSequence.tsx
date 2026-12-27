import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { Intro3DScene, type IntroTimelineState } from '../three/Intro3DScene';

interface IntroSequenceProps {
  onComplete: () => void;
  onActivateCore: () => void;
}

function playSubtleChime(freq: number, duration = 0.65) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.12, ctx.currentTime + duration);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.05);
    setTimeout(() => ctx.close().catch(() => {}), (duration + 0.15) * 1000);
  } catch {
    // Ignore autoplay or Web Audio restrictions
  }
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({
  onComplete,
  onActivateCore,
}) => {
  const [sceneLabel, setSceneLabel] = useState('01 / DARK ENTRY');
  const [progress, setProgress] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const textPersonalRef = useRef<HTMLDivElement>(null);
  const textIdentityRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const soundRef = useRef(false);

  const timelineState = useRef<IntroTimelineState>({
    fadeIn: 0,
    formation: 0,
    shieldMorph: 0,
    scanWave: -1.6,
    warp: 0,
    cameraZ: 8.2,
    cameraTilt: 0,
  });

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const s = timelineState.current;
    const tl = gsap.timeline({
      onUpdate: () => {
        setProgress(Math.round(tl.progress() * 100));
      },
      onComplete: () => {
        document.body.style.overflow = '';
        onActivateCore();
        onComplete();
      },
    });
    tlRef.current = tl;

    // Scene 1 — Dark Entry (0.0s -> 1.0s)
    tl.call(() => setSceneLabel('01 / DARK ENTRY'), undefined, 0)
      .to(s, { fadeIn: 1, cameraZ: 6.9, duration: 1.0, ease: 'power2.out' }, 0);

    // Scene 2 — 3D Particle Formation (0.9s -> 2.4s)
    tl.call(
      () => {
        setSceneLabel('02 / PARTICLE FORMATION');
        if (soundRef.current) playSubtleChime(220, 0.8);
      },
      undefined,
      0.9
    ).to(s, { formation: 1, cameraZ: 5.9, duration: 1.5, ease: 'power3.inOut' }, 0.9);

    // Scene 3 — Personal Introduction (2.3s -> 4.1s)
    tl.call(
      () => {
        setSceneLabel('03 / INTRODUCTION');
        if (soundRef.current) playSubtleChime(330, 0.7);
      },
      undefined,
      2.3
    )
      .to(s, { cameraTilt: 0.32, cameraZ: 5.55, duration: 1.8, ease: 'sine.inOut' }, 2.3)
      .fromTo(
        textPersonalRef.current,
        { opacity: 0, y: 24, scale: 0.96, filter: 'blur(8px)' },
        { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.75, ease: 'power3.out' },
        2.35
      )
      .to(
        textPersonalRef.current,
        { opacity: 0, y: -16, filter: 'blur(6px)', duration: 0.45, ease: 'power2.in' },
        3.75
      );

    // Scene 4 — Cybersecurity Identity (4.0s -> 5.45s)
    tl.call(
      () => {
        setSceneLabel('04 / CYBERSECURITY IDENTITY');
        if (soundRef.current) playSubtleChime(440, 0.75);
      },
      undefined,
      4.05
    )
      .to(s, { shieldMorph: 1, cameraTilt: 0, cameraZ: 5.85, duration: 0.95, ease: 'power3.inOut' }, 4.0)
      .fromTo(
        s,
        { scanWave: -1.35 },
        { scanWave: 1.4, duration: 1.15, ease: 'power1.inOut' },
        4.2
      )
      .fromTo(
        textIdentityRef.current,
        { opacity: 0, y: 20, scale: 0.97, filter: 'blur(8px)' },
        { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out' },
        4.25
      )
      .to(
        textIdentityRef.current,
        { opacity: 0, scale: 1.04, filter: 'blur(6px)', duration: 0.4, ease: 'power2.in' },
        5.25
      );

    // Scene 5 — Main Website Reveal (5.35s -> 6.45s)
    tl.call(
      () => {
        setSceneLabel('05 / ENTERING PORTFOLIO');
        onActivateCore();
        if (soundRef.current) playSubtleChime(523.25, 0.9);
      },
      undefined,
      5.35
    )
      .to(s, { warp: 1, cameraZ: 2.35, duration: 1.05, ease: 'power3.in' }, 5.35)
      .to(containerRef.current, { opacity: 0, duration: 0.65, ease: 'power2.inOut' }, 5.8);

    return () => {
      document.body.style.overflow = '';
      tl.kill();
    };
  }, [onComplete, onActivateCore]);

  const handleSkip = () => {
    tlRef.current?.kill();
    document.body.style.overflow = '';
    onActivateCore();
    onComplete();
  };

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-label="Cinematic 3D Introduction for Ayush Yadav"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#020305]"
    >
      {/* Subtle cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.14)_0%,rgba(2,3,5,0.88)_62%,#020305_100%)]"
      />

      {/* Real-time Three.js / R3F 3D Particle Scene */}
      <div className="absolute inset-0">
        <Intro3DScene timelineRef={timelineState} isMobile={isMobile} />
      </div>

      {/* Scene 3 — Personal Introduction Typography */}
      <div
        ref={textPersonalRef}
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center opacity-0"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_56%_40%_at_50%_50%,rgba(0,0,0,0.82)_0%,rgba(2,4,10,0.48)_52%,transparent_100%)]"
        />
        <div className="relative">
          <p className="font-display text-xs font-medium tracking-[0.42em] text-slate-200/95 uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] sm:text-sm">
            HELLO, I&apos;M
          </p>
          <h1 className="text-metallic-chrome mt-3 font-display text-4xl font-bold tracking-[0.14em] uppercase sm:text-6xl md:text-7xl">
            AYUSH YADAV
          </h1>
          <p className="text-luxury-electric mt-4 font-display text-[11px] font-semibold tracking-[0.3em] uppercase sm:text-sm">
            ASPIRING CYBERSECURITY PROFESSIONAL
          </p>
        </div>
      </div>

      {/* Scene 4 — Cybersecurity Identity Typography */}
      <div
        ref={textIdentityRef}
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center opacity-0"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_36%_at_50%_50%,rgba(0,0,0,0.84)_0%,rgba(2,4,10,0.46)_52%,transparent_100%)]"
        />
        <p className="text-white-blue-sheen relative font-display text-2xl font-semibold tracking-[0.22em] uppercase sm:text-4xl md:text-5xl">
          LEARNING. BUILDING. SECURING.
        </p>
      </div>

      {/* Top HUD — Scene status & subtle sound toggle */}
      <div className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-5 sm:px-8">
        <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.24em] text-sky-300/90 uppercase sm:text-xs">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
          <span>{sceneLabel}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            const next = !soundOn;
            setSoundOn(next);
            if (next) playSubtleChime(392, 0.55);
          }}
          aria-label={soundOn ? 'Mute intro sound' : 'Enable intro sound'}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 font-mono text-[10px] tracking-wider text-slate-300 backdrop-blur-md transition hover:border-sky-400/50 hover:text-white"
        >
          {soundOn ? <Volume2 className="h-3.5 w-3.5 text-sky-400" /> : <VolumeX className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{soundOn ? 'Sound On' : 'Sound Off'}</span>
        </button>
      </div>

      {/* Bottom HUD — Progress line & Skip Intro */}
      <div className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between gap-4 px-6 py-6 sm:px-8">
        <div className="flex flex-1 items-center gap-3">
          <div className="h-[2px] w-full max-w-[220px] overflow-hidden rounded-full bg-white/12">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-white transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-[10px] tracking-widest text-slate-400">
            {String(progress).padStart(2, '0')}%
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-4 py-2 font-mono text-[11px] tracking-wider text-slate-200 backdrop-blur-md transition hover:border-sky-400/60 hover:bg-sky-500/15 hover:text-white"
        >
          <span>Skip Intro</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

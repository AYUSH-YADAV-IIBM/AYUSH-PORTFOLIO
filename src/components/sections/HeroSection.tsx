import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass, Mail, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../../data/site';
import { MagneticButton } from '../ui/MagneticButton';

export const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-5 pb-20 pt-28 sm:px-8 lg:px-12"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="max-w-2xl"
        >
          {/* Floating glass status badge */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-sky-400/25 bg-[#090d16]/75 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-sky-300 uppercase">
              Interactive 3D Portfolio
            </span>
          </div>

          {/* Primary luxury metallic chrome typography */}
          <h1 className="text-metallic-chrome font-display text-5xl font-bold leading-[1.03] tracking-[0.06em] uppercase sm:text-7xl lg:text-[5.25rem]">
            {SITE_CONFIG.name.toUpperCase()}
          </h1>

          <div className="text-luxury-electric mt-3 font-display text-sm font-semibold tracking-[0.28em] uppercase sm:text-lg">
            {SITE_CONFIG.roleHeadline}
          </div>

          <p className="text-white-blue-sheen mt-5 font-display text-xl font-medium tracking-[0.12em] uppercase sm:text-2xl">
            &ldquo;{SITE_CONFIG.heroTagline}&rdquo;
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
            {SITE_CONFIG.mainMessage}
          </p>

          {/* Magnetic CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#050608] shadow-[0_0_24px_rgba(255,255,255,0.14)] transition hover:bg-sky-100"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('learning')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0a0e17]/70 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:border-sky-400/50 hover:bg-sky-500/10"
            >
              <Compass className="h-4 w-4 text-sky-400" />
              <span>My Learning Journey</span>
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-black/30 px-4 py-3 text-sm font-medium text-slate-200 backdrop-blur-md transition hover:border-sky-400/40 hover:text-white"
            >
              <Mail className="h-4 w-4 text-sky-300" />
              <span>Let&apos;s Connect</span>
            </MagneticButton>
          </div>

          {/* Floating glass interaction hint */}
          <div className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#070a12]/60 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-sky-400" />
            <span>Hover &amp; click the 3D core to pulse &bull; Scroll to morph</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 transition hover:text-sky-300 sm:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  );
};

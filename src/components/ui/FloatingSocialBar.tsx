import React from 'react';
import { Github, Instagram, Mail } from 'lucide-react';
import { VERIFIED_SOCIAL_LINKS, type SocialPlatformId } from '../../data/socialLinks';
import { MagneticButton } from './MagneticButton';

const ICON_MAP: Record<SocialPlatformId, React.ComponentType<{ className?: string }>> = {
  instagram: Instagram,
  github: Github,
  email: Mail,
};

interface FloatingSocialBarProps {
  visible: boolean;
}

/**
 * Floating 3D glassmorphism social sidebar on desktop (right edge)
 * and compact accessible bottom bar on mobile.
 */
export const FloatingSocialBar: React.FC<FloatingSocialBarProps> = ({ visible }) => {
  if (!visible) return null;

  return (
    <>
      {/* Desktop: Vertical floating 3D sidebar */}
      <aside
        aria-label="Social Media Links"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 md:flex"
      >
        <div
          className="glass-nav flex flex-col items-center gap-3 rounded-2xl border border-white/12 p-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
          style={{ perspective: '900px' }}
        >
          <span
            aria-hidden="true"
            className="h-5 w-[1px] bg-gradient-to-b from-transparent via-sky-400/60 to-transparent"
          />

          {VERIFIED_SOCIAL_LINKS.map((item) => {
            const Icon = ICON_MAP[item.id];
            return (
              <MagneticButton
                key={item.id}
                href={item.url}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                ariaLabel={`${item.name} — ${item.handle}`}
                strength={0.34}
                className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/60 hover:bg-sky-500/15 hover:text-white hover:shadow-[0_0_20px_rgba(56,189,248,0.35)]"
              >
                <span className="transition-transform duration-300 [transform-style:preserve-3d] group-hover:[transform:rotateY(18deg)_rotateX(-12deg)_scale(1.12)]">
                  <Icon className="h-[18px] w-[18px]" />
                </span>

                {/* Tooltip on left */}
                <span
                  role="tooltip"
                  className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-lg border border-white/12 bg-[#070b14]/95 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-white uppercase opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 translate-x-1.5"
                >
                  {item.name}
                </span>
              </MagneticButton>
            );
          })}

          <span
            aria-hidden="true"
            className="h-5 w-[1px] bg-gradient-to-b from-transparent via-sky-400/60 to-transparent"
          />
        </div>
      </aside>

      {/* Mobile: Compact accessible bottom-center floating bar */}
      <nav
        aria-label="Mobile Social Media Links"
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 md:hidden"
      >
        <div className="glass-nav flex items-center gap-2 rounded-full border border-white/12 px-3 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.7)]">
          {VERIFIED_SOCIAL_LINKS.map((item) => {
            const Icon = ICON_MAP[item.id];
            return (
              <a
                key={item.id}
                href={item.url}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={`${item.name} — ${item.handle}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/8 bg-white/[0.04] text-slate-300 transition active:scale-95 hover:border-sky-400/50 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
};

import React from 'react';
import { Github, Instagram, Mail, Shield } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../../data/site';
import { VERIFIED_SOCIAL_LINKS, type SocialPlatformId } from '../../data/socialLinks';

const ICON_MAP: Record<SocialPlatformId, React.ComponentType<{ className?: string }>> = {
  instagram: Instagram,
  github: Github,
  email: Mail,
};

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-white/8 bg-[#050608]/90 px-5 pb-20 pt-10 backdrop-blur-md sm:px-8 md:pb-10 lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/10 text-sky-400">
            <Shield className="h-4 w-4" />
          </span>
          <div>
            <div className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              {SITE_CONFIG.name}
            </div>
            <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
              Aspiring Cybersecurity Professional
            </div>
          </div>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs text-slate-400 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {VERIFIED_SOCIAL_LINKS.map((item) => {
            const Icon = ICON_MAP[item.id];
            return (
              <a
                key={item.id}
                href={item.url}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={`${item.name} — ${item.handle}`}
                title={item.name}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-sky-400/50 hover:bg-sky-500/12 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
          <p className="ml-2 font-mono text-[11px] text-slate-500">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}
          </p>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../../data/site';
import { TiltCard } from '../ui/TiltCard';

export const StudyPortalSection: React.FC = () => {
  return (
    <section className="relative z-10 px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <TiltCard
            maxTilt={3.5}
            className="glass-panel rounded-3xl border-sky-400/25 bg-gradient-to-br from-[#0c1628]/85 via-[#070b13]/85 to-[#050608]/90 p-8 sm:p-12"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky-500/12 blur-[100px]" />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-sky-400 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Featured Study Portal</span>
                </div>

                <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                  Learning never stops.
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  <strong className="font-semibold text-white">StudyZonee</strong> is a dedicated
                  educational study portal designed to organize learning materials in a clean,
                  accessible student interface — built and deployed on Netlify.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={SITE_CONFIG.studyPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#050608] transition hover:bg-sky-100"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Open StudyZonee</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <span className="font-mono text-xs text-slate-400">
                    studyzonee.netlify.app
                  </span>
                </div>
              </div>

              <div className="glass-card-subtle flex shrink-0 flex-col gap-3 rounded-2xl p-6 lg:w-72">
                <span className="font-mono text-[10px] tracking-[0.2em] text-sky-400 uppercase">
                  Portal Highlights
                </span>
                {[
                  'Organized study resources',
                  'Clean student interface',
                  'Fast static deployment',
                  'Open for continuous updates',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5 text-sm text-slate-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};

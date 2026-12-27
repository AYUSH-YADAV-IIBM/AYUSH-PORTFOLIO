import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Shield, Sparkles, Target } from 'lucide-react';
import { CURRENT_GOALS, SITE_CONFIG, TECH_INTERESTS } from '../../data/site';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

const interestIcons = [Shield, Code2, Cpu, Sparkles];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative z-10 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="About Me"
          title="Curiosity meets disciplined learning."
          subtitle={SITE_CONFIG.mainMessage}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Bio Glass Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              <span className="font-mono text-xs tracking-[0.2em] text-slate-400 uppercase">
                Profile Overview
              </span>
            </div>

            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              {SITE_CONFIG.aboutBio}
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-sky-400 uppercase">
                <Target className="h-3.5 w-3.5" />
                <span>Current Learning Goals</span>
              </div>
              <ul className="space-y-2.5">
                {CURRENT_GOALS.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Interactive 3D Interest Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {TECH_INTERESTS.map((interest, idx) => {
              const Icon = interestIcons[idx] ?? Sparkles;
              return (
                <motion.div
                  key={interest.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                >
                  <TiltCard
                    className={`h-full rounded-2xl p-5 ${
                      interest.primary
                        ? 'glass-panel border-sky-400/35 bg-sky-950/20'
                        : 'glass-card-subtle'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                          interest.primary
                            ? 'border-sky-400/40 bg-sky-500/15 text-sky-300'
                            : 'border-white/10 bg-white/5 text-slate-300'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      {interest.primary && (
                        <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-sky-300 uppercase">
                          Primary
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {interest.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {interest.description}
                    </p>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

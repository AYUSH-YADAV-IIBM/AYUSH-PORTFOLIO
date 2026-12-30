import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Clock, GitBranch, Github, Workflow } from 'lucide-react';
import { AUTOMATION_PROJECTS } from '../../data/automation';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

const ICONS = [Bot, Workflow, GitBranch];

export const AutomationSection: React.FC = () => {
  return (
    <section id="automation" className="relative z-10 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Additional Learning Interest • n8n"
          title="AUTOMATION & AI WORKFLOWS"
          subtitle="Exploring intelligent automation and connected workflows. No fake screenshots or fabricated execution logs — real workflow JSON links will be attached as repositories are published."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {AUTOMATION_PROJECTS.map((item, idx) => {
            const Icon = ICONS[idx] ?? Workflow;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
              >
                <TiltCard
                  maxTilt={5}
                  className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 transition hover:border-sky-400/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-sky-400 uppercase">
                        {item.code} &bull; {item.platform}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-200">
                        <Clock className="h-3 w-3" />
                        {item.status}
                      </span>
                    </div>

                    <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/12 text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-4 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="rounded-md border border-white/8 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/8 pt-4">
                    {item.githubUrl ? (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/12 px-4 py-2 text-xs font-medium text-white transition hover:bg-sky-500/22"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>View Workflow JSON</span>
                      </a>
                    ) : (
                      <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-slate-400">
                        <Github className="h-3.5 w-3.5 opacity-60" />
                        <span>Repository link pending</span>
                      </div>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

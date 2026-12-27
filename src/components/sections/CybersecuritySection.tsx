import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, RotateCcw, ShieldCheck, Sliders } from 'lucide-react';
import { CYBERSECURITY_ROADMAP } from '../../data/cybersecurity';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

const STAGES = [
  'All',
  'Foundation',
  'Core Security',
  'Offensive & Web',
  'Assessment & Tools',
] as const;

export const CybersecuritySection: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<(typeof STAGES)[number]>('All');
  const [editing, setEditing] = useState(false);

  const defaultProgressMap = useMemo(
    () =>
      Object.fromEntries(
        CYBERSECURITY_ROADMAP.map((item) => [item.id, item.defaultProgress])
      ) as Record<string, number>,
    []
  );

  const [progressMap, setProgressMap] = useLocalStorage<Record<string, number>>(
    'ayush-cyber-roadmap-progress',
    defaultProgressMap
  );

  const filtered =
    selectedStage === 'All'
      ? CYBERSECURITY_ROADMAP
      : CYBERSECURITY_ROADMAP.filter((item) => item.stage === selectedStage);

  const averageProgress = Math.round(
    CYBERSECURITY_ROADMAP.reduce((acc, item) => acc + (progressMap[item.id] ?? item.defaultProgress), 0) /
      CYBERSECURITY_ROADMAP.length
  );

  const updateProgress = (id: string, val: number) => {
    setProgressMap((prev) => ({ ...prev, [id]: val }));
  };

  return (
    <section id="cybersecurity" className="relative z-10 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Primary Career Direction"
            title="My Main Goal — Cybersecurity"
            subtitle="Every topic below represents an honest learning interest and roadmap milestone — not a claimed certification or professional credential."
          />

          <div className="mb-12 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs transition ${
                editing
                  ? 'border-sky-400/60 bg-sky-500/15 text-sky-200'
                  : 'border-white/15 bg-white/5 text-slate-300 hover:border-sky-400/40 hover:text-white'
              }`}
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>{editing ? 'Done Updating' : 'Update Roadmap Progress'}</span>
            </button>
            {editing && (
              <button
                type="button"
                onClick={() => setProgressMap(defaultProgressMap)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-slate-400 transition hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Summary banner */}
        <div className="glass-panel mb-8 flex flex-col justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/15 text-sky-300">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-lg font-semibold text-white">
                Interactive Learning Roadmap
              </div>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                Progress indicators reflect personal self-study tracking saved locally in this browser.
              </p>
            </div>
          </div>

          <div className="min-w-[180px]">
            <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
              <span className="text-slate-400 uppercase">Overall Self-Study</span>
              <span className="text-sky-300">{averageProgress}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${averageProgress}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400"
              />
            </div>
          </div>
        </div>

        {/* Stage filter pills */}
        <div className="mb-7 flex flex-wrap gap-2">
          {STAGES.map((stage) => {
            const active = selectedStage === stage;
            return (
              <button
                key={stage}
                type="button"
                onClick={() => setSelectedStage(stage)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border-sky-400/50 bg-sky-500/15 text-white'
                    : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {stage}
              </button>
            );
          })}
        </div>

        {/* Roadmap cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((item, idx) => {
            const val = progressMap[item.id] ?? item.defaultProgress;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (idx % 4) * 0.05 }}
              >
                <TiltCard maxTilt={4} className="glass-panel flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-sky-400 uppercase">
                        {item.stage}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                    </div>
                    <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-sky-300">
                      {val}%
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>

                  {/* Topics */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md border border-white/8 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  {/* Progress bar + optional slider */}
                  <div className="mt-5">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300"
                        style={{ width: `${val}%` }}
                      />
                    </div>
                    {editing && (
                      <label className="mt-3 flex items-center gap-3 text-xs text-slate-400">
                        <span className="font-mono">Adjust:</span>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={val}
                          onChange={(e) => updateProgress(item.id, Number(e.target.value))}
                          className="w-full accent-sky-400"
                        />
                      </label>
                    )}
                  </div>

                  {/* Future goal & resources */}
                  <div className="mt-5 border-t border-white/8 pt-4 text-xs text-slate-400">
                    <p>
                      <span className="font-medium text-slate-200">Future Goal:</span>{' '}
                      {item.futureGoal}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                        <BookOpen className="h-3 w-3" />
                        Resources:
                      </span>
                      {item.resources.map((res) => (
                        <a
                          key={res.url}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sky-400 transition hover:text-sky-300"
                        >
                          <span>{res.label}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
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

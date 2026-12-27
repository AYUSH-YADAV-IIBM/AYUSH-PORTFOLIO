import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  UserCheck,
  X,
} from 'lucide-react';
import type { RichProjectCaseStudy } from '../../data/projectCaseStudies';
import type { ProjectStatus } from '../../data/types';
import { TiltCard } from './TiltCard';

interface ProjectCaseStudyModalProps {
  study: RichProjectCaseStudy | null;
  status: ProjectStatus;
  onStatusChange: (status: ProjectStatus) => void;
  onClose: () => void;
}

const ALL_STATUSES: ProjectStatus[] = ['Completed', 'Demo', 'In Progress', 'Concept'];

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  study,
  status,
  onStatusChange,
  onClose,
}) => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setActiveStep(0);
  }, [study?.projectId]);

  useEffect(() => {
    if (!study) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${study.title} Technical Case Study`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-lg sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border-sky-400/25 bg-[#05070d]/95"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${study.title} case study`}
              className="sticky right-4 top-4 z-30 float-right mr-4 mt-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-slate-300 backdrop-blur-md transition hover:border-sky-400/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Cinematic Cover Header */}
            <div className="relative overflow-hidden border-b border-white/10 bg-[#04060b] px-6 pb-10 pt-12 sm:px-10">
              <div className="cyber-grid absolute inset-0 opacity-40" />
              <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]" />
              <div className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-sky-500/12 blur-[100px]" />

              <div className="relative">
                <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
                  <span className="rounded-full border border-sky-400/40 bg-sky-500/12 px-3 py-1 text-sky-300">
                    {study.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <UserCheck className="h-3.5 w-3.5 text-sky-400" />
                    {study.role}
                  </span>
                </div>

                <h2 className="text-metallic-chrome font-display text-3xl font-bold tracking-[0.08em] uppercase sm:text-5xl">
                  {study.title}
                </h2>
                <p className="text-luxury-electric mt-2 font-display text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm">
                  {study.subtitle}
                </p>
                {study.tagline && (
                  <p className="mt-2 font-mono text-xs text-slate-300">
                    &ldquo;{study.tagline}&rdquo;
                  </p>
                )}

                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {study.overview}
                </p>

                <div className="mt-7 flex flex-wrap gap-2.5">
                  {study.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                        link.primary
                          ? 'bg-white text-[#050608] hover:bg-sky-100'
                          : 'border border-white/15 bg-white/[0.05] text-white hover:border-sky-400/55 hover:bg-sky-500/15'
                      }`}
                    >
                      <ExternalLink className={`h-3.5 w-3.5 ${link.primary ? '' : 'text-sky-400'}`} />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-9 p-6 sm:p-10">
              {/* Verification / URL Notice */}
              {study.notice && (
                <div className="flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/[0.08] p-4 sm:p-5">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <div>
                    <div className="font-mono text-[11px] font-semibold tracking-wider text-amber-200 uppercase">
                      {study.notice.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-amber-100/85 sm:text-sm">
                      {study.notice.message}
                    </p>
                  </div>
                </div>
              )}

              {/* Editable Status */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5">
                <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                  Project Status (Editable Locally)
                </span>
                <div className="flex flex-wrap gap-2">
                  {ALL_STATUSES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => onStatusChange(s)}
                      className={`rounded-lg border px-3 py-1 text-xs font-medium transition ${
                        status === s
                          ? 'border-sky-400/60 bg-sky-500/20 text-white'
                          : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Confirmed Seeded Demo Data */}
              {study.stats && (
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-mono text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase">
                      {study.stats.heading}
                    </h3>
                    <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-200">
                      Seeded Demo Data
                    </span>
                  </div>
                  <p className="mb-4 text-xs text-slate-400">{study.stats.disclaimer}</p>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {study.stats.items.map((item) => (
                      <TiltCard
                        key={item.label}
                        maxTilt={4}
                        className="rounded-2xl border border-white/10 bg-black/40 p-4"
                      >
                        <div className="font-mono text-[10px] text-slate-400 uppercase">
                          {item.label}
                        </div>
                        <div className="mt-1 font-display text-3xl font-bold text-white">
                          {item.value}
                        </div>
                        {item.note && (
                          <div className="mt-1 text-xs text-sky-300/85">{item.note}</div>
                        )}
                      </TiltCard>
                    ))}
                  </div>
                </div>
              )}

              {/* Interactive Workflow */}
              {study.workflow && (
                <div>
                  <h3 className="mb-4 font-mono text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase">
                    {study.workflow.heading}
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
                    {study.workflow.steps.map((step, idx) => (
                      <button
                        key={step.step}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        className={`rounded-xl border p-3.5 text-left transition ${
                          activeStep === idx
                            ? 'border-sky-400/65 bg-sky-500/15 shadow-[0_0_20px_rgba(56,189,248,0.18)]'
                            : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                        }`}
                      >
                        <div className="font-mono text-[10px] text-sky-400">{step.step}</div>
                        <div className="mt-1 font-display text-sm font-semibold text-white">
                          {step.title}
                        </div>
                        <div className="mt-1 font-mono text-[10px] text-slate-400">
                          {step.actor}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 rounded-xl border border-sky-400/20 bg-sky-950/20 px-4 py-3 text-sm text-slate-200">
                    <span className="font-mono text-xs text-sky-400">
                      Step {study.workflow.steps[activeStep].step}:
                    </span>{' '}
                    {study.workflow.steps[activeStep].detail}
                  </div>
                </div>
              )}

              {/* Feature Groups */}
              <div>
                <h3 className="mb-4 font-mono text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase">
                  Features &amp; Scope
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {study.featureGroups.map((group) => (
                    <TiltCard
                      key={group.title}
                      maxTilt={4}
                      className="glass-card-subtle h-full rounded-2xl p-5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-sky-400">
                          <Layers className="h-4 w-4" />
                        </span>
                        <div>
                          <h4 className="font-display text-base font-semibold text-white">
                            {group.title}
                          </h4>
                          <p className="font-mono text-[10px] text-slate-400">
                            {group.subtitle}
                          </p>
                        </div>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </TiltCard>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h3 className="mb-4 font-mono text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase">
                  Technology Stack
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {study.techStack.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] tracking-wider text-sky-300 uppercase">
                        <Cpu className="h-3.5 w-3.5" />
                        <span>{group.category}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/8 bg-black/40 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Structured Case Study Sections */}
              <div className="space-y-4">
                {study.sections.map((sec) => (
                  <div
                    key={sec.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
                  >
                    <div className="font-mono text-[10px] tracking-[0.2em] text-sky-400 uppercase">
                      {sec.label} / Case Study
                    </div>
                    <h4 className="mt-1 font-display text-lg font-semibold text-white">
                      {sec.title}
                    </h4>
                    {sec.content && (
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{sec.content}</p>
                    )}
                    {sec.bullets && (
                      <ul className="mt-3 space-y-2">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm text-slate-300">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Contributions */}
              <div className="glass-card-subtle rounded-2xl p-6">
                <h3 className="mb-3 font-mono text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase">
                  My Development Contributions
                </h3>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {study.contributions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <span className="mt-1 font-mono text-[10px] text-sky-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Outcome */}
              <div className="rounded-2xl border border-sky-400/20 bg-sky-950/15 p-6">
                <div className="font-mono text-[10px] tracking-[0.2em] text-sky-400 uppercase">
                  Project Outcome
                </div>
                <p className="mt-2 font-display text-lg font-medium text-white">
                  {study.outcome}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  Film,
  GitCommit,
  Instagram,
  Layers,
  Lock,
  MapPin,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { PRIYATAM_CASE_STUDY } from '../../data/priyatamCaseStudy';
import type { ProjectStatus } from '../../data/types';
import { TiltCard } from './TiltCard';

interface PriyatamCaseStudyModalProps {
  open: boolean;
  status: ProjectStatus;
  onStatusChange: (status: ProjectStatus) => void;
  onClose: () => void;
}

const ALL_STATUSES: ProjectStatus[] = ['Completed', 'Demo', 'In Progress', 'Concept'];

const PORTAL_ICONS = {
  client: Users,
  admin: Layers,
  editor: Film,
  security: Lock,
};

export const PriyatamCaseStudyModal: React.FC<PriyatamCaseStudyModalProps> = ({
  open,
  status,
  onStatusChange,
  onClose,
}) => {
  const [activeStage, setActiveStage] = useState(0);
  const data = PRIYATAM_CASE_STUDY;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Priyatam Edits Technical Case Study"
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
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Priyatam Edits case study"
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
                    Featured Case Study &bull; Project 01
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-sky-400" />
                    {data.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <UserCheck className="h-3.5 w-3.5 text-sky-400" />
                    {data.role}
                  </span>
                </div>

                <h2 className="text-metallic-chrome font-display text-3xl font-bold tracking-[0.08em] uppercase sm:text-5xl">
                  {data.title}
                </h2>
                <p className="text-luxury-electric mt-2 font-display text-xs font-semibold tracking-[0.22em] uppercase sm:text-sm">
                  {data.category}
                </p>

                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {data.overview}
                </p>

                {/* Verified Project Links */}
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {data.links.map((link, idx) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                        idx === 0
                          ? 'bg-white text-[#050608] hover:bg-sky-100'
                          : 'border border-white/15 bg-white/[0.05] text-white hover:border-sky-400/55 hover:bg-sky-500/15'
                      }`}
                    >
                      {link.label === 'Instagram' ? (
                        <Instagram className="h-3.5 w-3.5 text-sky-300" />
                      ) : (
                        <ExternalLink className={`h-3.5 w-3.5 ${idx === 0 ? '' : 'text-sky-400'}`} />
                      )}
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-10 p-6 sm:p-10">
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

              {/* Interactive Workflow Diagram */}
              <div>
                <h3 className="mb-4 font-mono text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase">
                  01 / End-to-End Platform Workflow
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
                  {data.workflow.map((stage, idx) => {
                    const isActive = activeStage === idx;
                    return (
                      <button
                        key={stage.step}
                        type="button"
                        onClick={() => setActiveStage(idx)}
                        className={`rounded-xl border p-3.5 text-left transition ${
                          isActive
                            ? 'border-sky-400/65 bg-sky-500/15 shadow-[0_0_20px_rgba(56,189,248,0.18)]'
                            : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                        }`}
                      >
                        <div className="font-mono text-[10px] text-sky-400">{stage.step}</div>
                        <div className="mt-1 font-display text-sm font-semibold text-white">
                          {stage.title}
                        </div>
                        <div className="mt-1 font-mono text-[10px] text-slate-400">
                          {stage.actor}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 rounded-xl border border-sky-400/20 bg-sky-950/20 px-4 py-3 text-sm text-slate-200">
                  <span className="font-mono text-xs text-sky-400">
                    Stage {data.workflow[activeStage].step}:
                  </span>{' '}
                  {data.workflow[activeStage].detail}
                </div>
              </div>

              {/* Core Platform Features — 3D Tilt Portal Cards */}
              <div>
                <h3 className="mb-4 font-mono text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase">
                  02 / Core Platform Portals &amp; Security
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {data.portals.map((portal) => {
                    const Icon = PORTAL_ICONS[portal.id];
                    return (
                      <TiltCard
                        key={portal.id}
                        maxTilt={4}
                        className="glass-card-subtle h-full rounded-2xl p-5"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05]"
                            style={{ color: portal.accent }}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <h4 className="font-display text-base font-semibold text-white">
                              {portal.title}
                            </h4>
                            <p className="font-mono text-[10px] text-slate-400">
                              {portal.subtitle}
                            </p>
                          </div>
                        </div>

                        <ul className="mt-4 space-y-2">
                          {portal.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </TiltCard>
                    );
                  })}
                </div>
              </div>

              {/* Technology Stack */}
              <div>
                <h3 className="mb-4 font-mono text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase">
                  03 / Technology Stack
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {data.techStack.map((group) => (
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

              {/* My Role & Key Contributions */}
              <div>
                <h3 className="mb-4 font-mono text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase">
                  04 / My Role &amp; Key Contributions
                </h3>
                <div className="glass-card-subtle rounded-2xl p-6">
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {data.contributions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <span className="mt-1 font-mono text-[10px] text-sky-400">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Production Deployment & Recorded Verification Panel */}
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-mono text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase">
                    05 / Production Deployment &amp; Verification Record
                  </h3>
                  <span className="rounded-full border border-amber-400/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-200">
                    Recorded Results (Not Re-Audited)
                  </span>
                </div>

                <div className="rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#0b1324]/85 to-[#060911]/90 p-6">
                  <p className="mb-5 text-xs text-slate-400">{data.verification.disclaimer}</p>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                      <div className="font-mono text-[10px] text-slate-400 uppercase">
                        Deployment Status
                      </div>
                      <div className="mt-1 font-display text-lg font-semibold text-emerald-300">
                        {data.verification.deploymentStatus}
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                      <div className="flex items-center gap-1 font-mono text-[10px] text-slate-400 uppercase">
                        <GitCommit className="h-3 w-3 text-sky-400" />
                        Commit
                      </div>
                      <div className="mt-1 font-mono text-lg font-semibold text-white">
                        {data.verification.commit}
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                      <div className="font-mono text-[10px] text-slate-400 uppercase">
                        GitHub Actions Run
                      </div>
                      <div className="mt-1 font-mono text-sm font-semibold text-white">
                        {data.verification.actionsRunId}
                      </div>
                      <div className="font-mono text-[10px] text-emerald-300">
                        {data.verification.actionsResult}
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                      <div className="font-mono text-[10px] text-slate-400 uppercase">
                        Regression &amp; Security
                      </div>
                      <div className="mt-1 font-display text-lg font-semibold text-sky-300">
                        {data.verification.checksPassed}
                      </div>
                    </div>
                  </div>

                  {/* Verified Pages & Edge Function */}
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-black/35 p-4">
                      <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] tracking-wider text-slate-300 uppercase">
                        <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                        Recorded Production Pages
                      </div>
                      <ul className="space-y-1.5 text-xs">
                        {data.verification.pages.map((p) => (
                          <li key={p.name} className="flex items-center justify-between text-slate-300">
                            <span>{p.name}</span>
                            <span className="font-mono text-emerald-300">{p.status}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-black/35 p-4">
                      <div className="mb-2.5 font-mono text-[10px] tracking-wider text-slate-300 uppercase">
                        Edge Function Record
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        <li className="flex justify-between">
                          <span>Name</span>
                          <span className="font-mono text-white">
                            {data.verification.edgeFunction.name}
                          </span>
                        </li>
                        <li className="flex justify-between">
                          <span>Status</span>
                          <span className="font-mono text-emerald-300">
                            {data.verification.edgeFunction.status}
                          </span>
                        </li>
                        <li className="flex justify-between">
                          <span>Version</span>
                          <span className="font-mono text-white">
                            {data.verification.edgeFunction.version}
                          </span>
                        </li>
                        <li className="flex justify-between">
                          <span>JWT Verification</span>
                          <span className="font-mono text-sky-300">
                            {data.verification.edgeFunction.jwtVerification}
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-slate-400">{data.verification.checksNote}</p>
                </div>
              </div>

              {/* Project Outcome */}
              <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-6">
                <div className="font-mono text-[10px] tracking-[0.2em] text-sky-400 uppercase">
                  Project Outcome
                </div>
                <p className="mt-2 font-display text-lg font-medium text-white sm:text-xl">
                  {data.outcome}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

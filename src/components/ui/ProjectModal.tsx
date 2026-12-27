import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Clock, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem, ProjectStatus } from '../../data/types';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  status: ProjectStatus;
  onStatusChange: (status: ProjectStatus) => void;
  onClose: () => void;
}

const ALL_STATUSES: ProjectStatus[] = ['Completed', 'Demo', 'In Progress', 'Concept'];

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  status,
  onStatusChange,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} project details`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-slate-300 backdrop-blur-md transition hover:border-white/35 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <ProjectVisual project={project} className="h-52" />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] tracking-[0.2em] text-sky-400 uppercase">
                  {project.category} &bull; {project.type}
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                {project.title}
              </h3>

              {project.tagline && (
                <p className="mt-1 font-mono text-xs text-sky-300">&ldquo;{project.tagline}&rdquo;</p>
              )}

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.description}
              </p>

              {/* Editable status selector */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="mb-2.5 font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                  Development Status (Editable &amp; Saved Locally)
                </div>
                <div className="flex flex-wrap gap-2">
                  {ALL_STATUSES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => onStatusChange(s)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        status === s
                          ? 'border-sky-400/60 bg-sky-500/20 text-white'
                          : 'border-white/10 bg-transparent text-slate-400 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mt-6">
                <h4 className="mb-2.5 font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Main Features */}
              <div className="mt-6">
                <h4 className="mb-3 font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
                  Core Features &amp; Scope
                </h4>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Planned Features */}
              {project.plannedFeatures && project.plannedFeatures.length > 0 && (
                <div className="mt-6">
                  <h4 className="mb-3 font-mono text-xs tracking-[0.18em] text-amber-300/90 uppercase">
                    Planned / Concept Features
                  </h4>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.plannedFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-slate-400">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400/80" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.note && (
                <p className="mt-5 rounded-xl border border-white/8 bg-white/[0.02] p-3 text-xs text-slate-400">
                  Note: {project.note}
                </p>
              )}

              {/* External Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#050608] transition hover:bg-sky-100"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:border-sky-400/50"
                  >
                    <Github className="h-4 w-4" />
                    <span>View GitHub Repository</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

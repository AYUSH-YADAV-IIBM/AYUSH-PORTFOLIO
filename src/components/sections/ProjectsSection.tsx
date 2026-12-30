import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Info } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/projects';
import type { ProjectItem, ProjectStatus } from '../../data/types';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';
import { ProjectVisual } from '../ui/ProjectVisual';
import { ProjectModal } from '../ui/ProjectModal';
import { PriyatamCaseStudyModal } from '../ui/PriyatamCaseStudyModal';
import { ProjectCaseStudyModal } from '../ui/ProjectCaseStudyModal';
import { RICH_PROJECT_CASE_STUDIES } from '../../data/projectCaseStudies';

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Completed: 'border-emerald-400/35 bg-emerald-500/12 text-emerald-300',
  Demo: 'border-sky-400/35 bg-sky-500/12 text-sky-300',
  'In Progress': 'border-amber-400/35 bg-amber-500/12 text-amber-300',
  Concept: 'border-slate-400/30 bg-slate-500/12 text-slate-300',
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [categoryTab, setCategoryTab] = useState<'all' | 'premium' | 'standard'>('all');

  const defaultStatuses = useMemo(
    () =>
      Object.fromEntries(PROJECTS_DATA.map((p) => [p.id, p.defaultStatus])) as Record<
        string,
        ProjectStatus
      >,
    []
  );

  const [statusMap, setStatusMap] = useLocalStorage<Record<string, ProjectStatus>>(
    'ayush-project-statuses',
    defaultStatuses
  );

  const premiumProjects = PROJECTS_DATA.filter((p) => p.category === 'premium');
  const standardProjects = PROJECTS_DATA.filter((p) => p.category === 'standard');

  const handleStatusChange = (projectId: string, nextStatus: ProjectStatus) => {
    setStatusMap((prev) => ({ ...prev, [projectId]: nextStatus }));
  };

  const renderGrid = (projects: ProjectItem[]) => (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project, idx) => {
        const currentStatus = statusMap[project.id] ?? project.defaultStatus;
        return (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: idx * 0.06 }}
          >
            <TiltCard
              maxTilt={5}
              glowColor={`${project.accentColor}26`}
              className="group glass-panel flex h-full flex-col rounded-2xl transition hover:border-sky-400/35"
            >
              <ProjectVisual project={project} />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                    {project.type}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${STATUS_STYLES[currentStatus]}`}
                  >
                    {currentStatus}
                  </span>
                </div>

                {project.tagline && (
                  <p className="mt-2 font-mono text-xs text-sky-300/90">
                    &ldquo;{project.tagline}&rdquo;
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

                {/* Tech pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/8 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/8 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
                      project.id === 'priyatam-edits' ||
                      Boolean(RICH_PROJECT_CASE_STUDIES[project.id])
                        ? 'border border-sky-400/40 bg-sky-500/18 text-white hover:bg-sky-500/30'
                        : 'bg-white/10 text-white hover:bg-sky-500/20 hover:text-sky-100'
                    }`}
                  >
                    <Info className="h-3.5 w-3.5" />
                    <span>
                      {project.id === 'priyatam-edits' ||
                      Boolean(RICH_PROJECT_CASE_STUDIES[project.id])
                        ? 'Full Case Study'
                        : 'Project Details'}
                    </span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3.5 py-2 text-xs font-medium text-sky-300 transition hover:bg-sky-500/20 hover:text-white"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-white/12 bg-white/[0.02] px-2.5 py-2 font-mono text-[10px] text-slate-400">
                      <Github className="h-3 w-3 opacity-60" />
                      <span>Repository link pending</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open ${project.title} details`}
                    className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        );
      })}
    </div>
  );

  return (
    <section id="projects" className="relative z-10 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Selected Work & Concepts"
            title="Projects Gallery"
            subtitle="Organized into Premium and Standard builds. Click any project to inspect features, planned concepts, or update its development status locally."
          />

          <div className="mb-12 flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'All Projects' },
                { id: 'premium', label: 'Premium' },
                { id: 'standard', label: 'Standard' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryTab(tab.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  categoryTab === tab.id
                    ? 'border-sky-400/50 bg-sky-500/15 text-white'
                    : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {(categoryTab === 'all' || categoryTab === 'premium') && (
          <div className="mb-14">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
              <h3 className="font-mono text-xs font-semibold tracking-[0.24em] text-sky-300 uppercase">
                Premium Projects
              </h3>
            </div>
            {renderGrid(premiumProjects)}
          </div>
        )}

        {(categoryTab === 'all' || categoryTab === 'standard') && (
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-slate-400" />
              <h3 className="font-mono text-xs font-semibold tracking-[0.24em] text-slate-300 uppercase">
                Standard Projects
              </h3>
            </div>
            {renderGrid(standardProjects)}
          </div>
        )}
      </div>

      <PriyatamCaseStudyModal
        open={selectedProject?.id === 'priyatam-edits'}
        status={statusMap['priyatam-edits'] ?? 'Completed'}
        onStatusChange={(next) => handleStatusChange('priyatam-edits', next)}
        onClose={() => setSelectedProject(null)}
      />

      <ProjectCaseStudyModal
        study={
          selectedProject && RICH_PROJECT_CASE_STUDIES[selectedProject.id]
            ? RICH_PROJECT_CASE_STUDIES[selectedProject.id]
            : null
        }
        status={
          selectedProject
            ? statusMap[selectedProject.id] ?? selectedProject.defaultStatus
            : 'Concept'
        }
        onStatusChange={(next) => {
          if (selectedProject) handleStatusChange(selectedProject.id, next);
        }}
        onClose={() => setSelectedProject(null)}
      />

      <ProjectModal
        project={
          selectedProject &&
          selectedProject.id !== 'priyatam-edits' &&
          !RICH_PROJECT_CASE_STUDIES[selectedProject.id]
            ? selectedProject
            : null
        }
        status={
          selectedProject
            ? statusMap[selectedProject.id] ?? selectedProject.defaultStatus
            : 'Concept'
        }
        onStatusChange={(next) => {
          if (selectedProject) handleStatusChange(selectedProject.id, next);
        }}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

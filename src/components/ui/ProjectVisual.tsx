import React from 'react';
import type { ProjectItem } from '../../data/types';
import { Activity, BookOpen, Film, Home, Layers, Utensils } from 'lucide-react';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Original abstract geometric preview art for each project card
 * (avoids broken external image URLs or placeholder photos).
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project, className = 'h-48' }) => {
  const iconMap = {
    video: Film,
    agency: Layers,
    restaurant: Utensils,
    services: Home,
    iot: Activity,
    education: BookOpen,
  };
  const Icon = iconMap[project.visualPattern];

  return (
    <div
      className={`relative w-full overflow-hidden border-b border-white/8 bg-[#070a10] ${className}`}
    >
      {/* Architectural micro-grid */}
      <div className="cyber-grid absolute inset-0 opacity-45" />

      {/* Accent radial light */}
      <div
        className="absolute -right-10 -top-10 h-44 w-44 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-125"
        style={{ backgroundColor: `${project.accentColor}26` }}
      />
      <div
        className="absolute -bottom-12 -left-10 h-36 w-36 rounded-full blur-3xl"
        style={{ backgroundColor: `${project.accentColor}16` }}
      />

      {/* Pattern-specific minimal wireframe motif */}
      <div className="relative flex h-full w-full flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.22em] text-slate-400 uppercase">
            {project.code}
          </span>
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5"
            style={{ color: project.accentColor }}
          >
            <Icon className="h-4 w-4" />
          </span>
        </div>

        {/* Center geometric telemetry */}
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="font-display text-lg font-semibold tracking-tight text-white/95">
              {project.title}
            </div>
            <div className="flex gap-1.5">
              <span
                className="h-1 w-10 rounded-full"
                style={{ backgroundColor: `${project.accentColor}90` }}
              />
              <span className="h-1 w-4 rounded-full bg-white/15" />
              <span className="h-1 w-2 rounded-full bg-white/10" />
            </div>
          </div>

          <div className="hidden items-end gap-1 sm:flex">
            {[28, 42, 22, 54, 36].map((h, idx) => (
              <span
                key={idx}
                className="w-1.5 rounded-t-sm bg-white/10 transition-all duration-500 group-hover:bg-sky-400/50"
                style={{ height: `${h}%`, maxHeight: 36, minHeight: 10 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

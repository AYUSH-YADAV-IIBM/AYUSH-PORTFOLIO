export type ProjectCategory = 'premium' | 'standard';

export type ProjectStatus = 'Completed' | 'Demo' | 'In Progress' | 'Concept';

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  tagline?: string;
  type: string;
  category: ProjectCategory;
  defaultStatus: ProjectStatus;
  description: string;
  technologies: string[];
  features: string[];
  plannedFeatures?: string[];
  liveUrl?: string;
  githubUrl?: string;
  accentColor: string;
  visualPattern: 'video' | 'agency' | 'restaurant' | 'services' | 'iot' | 'education';
  note?: string;
}

export interface LearningArea {
  id: string;
  title: string;
  stage: 'Foundation' | 'Core Security' | 'Offensive & Web' | 'Assessment & Tools';
  description: string;
  topics: string[];
  resources: { label: string; url: string }[];
  defaultProgress: number; // 0 to 100 — editable by user, persisted locally
  futureGoal: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  priority?: boolean;
  items: {
    name: string;
    context: string;
  }[];
}

export interface TimelineMilestone {
  id: string;
  phase: string;
  title: string;
  description: string;
  focus: string[];
  status: 'Active Focus' | 'Building Foundation' | 'Ongoing' | 'Future Goal';
  isCustom?: boolean;
}

import type { SkillCategory } from './types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cybersecurity-focus',
    title: 'Cybersecurity Focus',
    subtitle: 'Primary Career Direction & Active Learning',
    accent: '#38bdf8',
    priority: true,
    items: [
      { name: 'Networking Fundamentals', context: 'Active learning topic' },
      { name: 'Linux', context: 'Operating system basics' },
      { name: 'Web Security', context: 'OWASP & safe web practices' },
      { name: 'Security Fundamentals', context: 'Core concepts & mindset' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Languages explored for logic and projects',
    accent: '#3b82f6',
    items: [
      { name: 'Python', context: 'Scripting & learning automation' },
      { name: 'C', context: 'Core programming fundamentals' },
      { name: 'JavaScript', context: 'Interactive web logic' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Frontend interfaces and modern web apps',
    accent: '#60a5fa',
    items: [
      { name: 'HTML', context: 'Semantic document structure' },
      { name: 'CSS', context: 'Responsive layouts & styling' },
      { name: 'JavaScript', context: 'Dynamic client behavior' },
      { name: 'React', context: 'Component-driven UI development' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Workflow, versioning, and backend services',
    accent: '#94a3b8',
    items: [
      { name: 'Git', context: 'Version control workflow' },
      { name: 'GitHub', context: 'Code hosting & collaboration' },
      { name: 'VS Code', context: 'Primary development editor' },
      { name: 'Supabase', context: 'Database & backend exploration' },
      { name: 'Vite', context: 'Fast modern build tooling' },
    ],
  },
  {
    id: 'other-interests',
    title: 'Other Interests',
    subtitle: 'Broadening perspective beyond code',
    accent: '#cbd5e1',
    items: [
      { name: 'Data Analysis', context: 'Exploring insights from data' },
      { name: 'Digital Marketing', context: 'Audience & brand strategy' },
      { name: 'Automation', context: 'Streamlining repetitive tasks' },
      { name: 'UI/UX', context: 'Clean, intentional interface design' },
    ],
  },
];

import type { SkillCategory } from './types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cybersecurity-focus',
    title: 'Cybersecurity (Primary Career Focus)',
    subtitle: 'Active learning toward SOC Analyst / Blue Team direction',
    accent: '#38bdf8',
    priority: true,
    items: [
      { name: 'Linux (Ubuntu & Kali)', context: 'Commands, permissions, Bash' },
      { name: 'Networking', context: 'IP, DNS, ports, protocols' },
      { name: 'Security Tools', context: 'Nmap, Subfinder, WPScan, Metasploit' },
      { name: 'TryHackMe & VMs', context: 'Guided labs & authorized concepts' },
    ],
  },
  {
    id: 'fullstack-development',
    title: 'Full-stack Development',
    subtitle: 'Additional technical interest',
    accent: '#3b82f6',
    items: [
      { name: 'HTML & CSS', context: 'Responsive UI foundations' },
      { name: 'JavaScript', context: 'Interactive frontend & logic' },
      { name: 'React & Vite', context: 'Modern web apps & tooling' },
      { name: 'Supabase & PostgreSQL', context: 'Database & auth exploration' },
      { name: 'API Integration', context: 'Connecting services cleanly' },
      { name: 'Git & GitHub', context: 'Version control & collaboration' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Additional technical interest',
    accent: '#60a5fa',
    items: [
      { name: 'Python', context: 'Scripting & learning automation' },
      { name: 'C', context: 'Core programming fundamentals' },
      { name: 'JavaScript', context: 'Web & interactive logic' },
    ],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    subtitle: 'Additional technical interest',
    accent: '#94a3b8',
    items: [
      { name: 'Data analysis fundamentals', context: 'Structured exploration' },
      { name: 'Dataset understanding', context: 'Reading patterns & context' },
      { name: 'Python-based analysis learning', context: 'Ongoing study' },
      { name: 'Analytical thinking', context: 'Problem breakdown' },
    ],
  },
];

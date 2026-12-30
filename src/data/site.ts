import { PRIMARY_EMAIL, VERIFIED_SOCIAL_LINKS } from './socialLinks';

const githubLink = VERIFIED_SOCIAL_LINKS.find((s) => s.id === 'github')?.url ?? '';
const instagramLink = VERIFIED_SOCIAL_LINKS.find((s) => s.id === 'instagram')?.url ?? '';

export const SITE_CONFIG = {
  name: 'Ayush Yadav',
  shortName: 'AY',
  roleHeadline: 'Aspiring Cybersecurity Professional • SOC Analyst / Blue Team',
  heroTagline: 'Learning Security. Building Technology. Solving Problems.',
  careerDirection: 'SOC Analyst / Blue Team',
  mainMessage:
    'Focused on building a strong foundation in Cybersecurity (SOC Analyst / Blue Team) while exploring Full-stack Development, Python, C, JavaScript, Data Analysis, AI, and Automation as additional learning interests.',
  aboutBio:
    "I'm Ayush Yadav, an aspiring Cybersecurity professional currently pursuing BCA at IGNOU. My primary career goal is Cybersecurity with a Blue Team / SOC Analyst direction. Alongside security labs, Linux, and networking, I explore Full-stack Development, programming (Python, C, JavaScript), Data Analysis, AI, and n8n automation through practical projects and continuous learning.",
  closingStatement:
    'Learning Security. Building Technology. Solving Problems. — Honest progress, continuous labs, and practical projects.',
  studyPortalUrl: 'https://studyzonee.netlify.app/',
  contact: {
    email: PRIMARY_EMAIL,
    isEmailConfigured: true,
    github: githubLink,
    instagram: instagramLink,
    formEndpoint: '',
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'automation', label: 'Automation' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const TECH_INTERESTS = [
  {
    title: 'Cybersecurity (Primary)',
    description:
      'Primary career goal — Linux, networking, defensive monitoring, and building toward SOC Analyst / Blue Team roles.',
    primary: true,
  },
  {
    title: 'Full-stack Development',
    description:
      'Additional interest — building responsive web apps with HTML, CSS, JavaScript, React, Vite, and Supabase.',
    primary: false,
  },
  {
    title: 'Programming',
    description:
      'Additional interest — strengthening fundamentals and logic using Python, C, and JavaScript.',
    primary: false,
  },
  {
    title: 'AI, Data & Automation',
    description:
      'Additional interest — exploring n8n workflows, AI-assisted automation, and data analysis fundamentals.',
    primary: false,
  },
];

export const CURRENT_GOALS = [
  'Strengthen Linux command-line fluency across Ubuntu and Kali Linux.',
  'Deepen networking fundamentals: IP addressing, DNS, ports, protocols, and troubleshooting.',
  'Continue hands-on practice on TryHackMe labs and isolated virtual machine exercises.',
  'Explore defensive Blue Team / SOC Analyst workflows including log reading and incident awareness.',
  'Document every lab, workflow, and project transparently without exaggerating experience.',
];

export const EDUCATION_DATA = {
  degree: 'Bachelor of Computer Applications (BCA)',
  university: 'IGNOU (Indira Gandhi National Open University)',
  status: 'Pursuing',
  subjects: [
    'Computer Basics & PC Software',
    'Mathematics',
    'Practical Lab',
    'English at the Workplace',
    'Environmental Studies',
  ],
};

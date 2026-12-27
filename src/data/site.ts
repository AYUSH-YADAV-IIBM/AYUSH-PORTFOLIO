import { PRIMARY_EMAIL, VERIFIED_SOCIAL_LINKS } from './socialLinks';

const githubLink = VERIFIED_SOCIAL_LINKS.find((s) => s.id === 'github')?.url ?? '';
const instagramLink = VERIFIED_SOCIAL_LINKS.find((s) => s.id === 'instagram')?.url ?? '';

export const SITE_CONFIG = {
  name: 'Ayush Yadav',
  shortName: 'AY',
  roleHeadline: 'Aspiring Cybersecurity Professional',
  heroTagline: 'Learning. Building. Securing.',
  mainMessage:
    'Building my future in Cybersecurity, exploring technology and creating meaningful digital experiences.',
  aboutBio:
    "I'm Ayush Yadav, a technology enthusiast with a primary interest in Cybersecurity. I enjoy exploring programming, web development and emerging technologies. Through practical projects and continuous learning, I'm working towards building a strong foundation in cybersecurity and software development.",
  closingStatement:
    'I am building my future in Cybersecurity, learning continuously and turning my knowledge into practical projects.',
  studyPortalUrl: 'https://studyzonee.netlify.app/',
  // Contact & verified social links sourced from src/data/socialLinks.ts
  contact: {
    email: PRIMARY_EMAIL,
    isEmailConfigured: true,
    github: githubLink,
    instagram: instagramLink,
    // Set to your Formspree / Web3Forms / custom API endpoint to enable live email submission
    formEndpoint: '',
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'learning', label: 'Learning' },
  { id: 'contact', label: 'Contact' },
] as const;

export const TECH_INTERESTS = [
  {
    title: 'Cybersecurity',
    description: 'Primary career direction — understanding systems, networks, vulnerabilities, and defensive thinking.',
    primary: true,
  },
  {
    title: 'Web Development',
    description: 'Building responsive, dark-first interfaces and full-stack web experiences with React and modern tooling.',
    primary: false,
  },
  {
    title: 'Programming',
    description: 'Writing clean logic in Python, C, and JavaScript to strengthen problem-solving fundamentals.',
    primary: false,
  },
  {
    title: 'Automation & UI/UX',
    description: 'Exploring workflow automation, thoughtful user experience, and emerging digital systems.',
    primary: false,
  },
];

export const CURRENT_GOALS = [
  'Strengthen computer networking, TCP/IP, DNS, and HTTP/HTTPS fundamentals.',
  'Become comfortable working daily inside the Linux command-line environment.',
  'Write practical Python scripts for automation and security learning labs.',
  'Understand common web security risks and how modern applications defend against them.',
  'Document every project and learning milestone transparently in public.',
];

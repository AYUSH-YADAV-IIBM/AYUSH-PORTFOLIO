import type { LearningArea } from './types';

export const CYBERSECURITY_ROADMAP: LearningArea[] = [
  {
    id: 'networking',
    title: 'Networking Fundamentals',
    stage: 'Foundation',
    description:
      'Exploring how devices communicate across local networks and the internet, including packet flow, routing, and core protocols.',
    topics: ['OSI & TCP/IP Models', 'IPv4 / Subnetting', 'DNS & HTTP/HTTPS', 'Ports & Protocols'],
    resources: [
      { label: 'Cisco Networking Basics', url: 'https://www.netacad.com/' },
      { label: 'Cloudflare Learning Center', url: 'https://www.cloudflare.com/learning/' },
    ],
    defaultProgress: 25,
    futureGoal: 'Inspect and reason confidently about packet captures and network architectures.',
  },
  {
    id: 'linux',
    title: 'Linux',
    stage: 'Foundation',
    description:
      'Building fluency in the Linux operating system, file permissions, shell workflows, processes, and system administration basics.',
    topics: ['CLI Navigation & Piping', 'Users & Permissions', 'Processes & Services', 'Bash Basics'],
    resources: [
      { label: 'Linux Journey', url: 'https://linuxjourney.com/' },
      { label: 'OverTheWire Bandit', url: 'https://overthewire.org/wargames/bandit/' },
    ],
    defaultProgress: 20,
    futureGoal: 'Operate Linux environments smoothly for development, labs, and security tooling.',
  },
  {
    id: 'python-sec',
    title: 'Python Programming',
    stage: 'Foundation',
    description:
      'Using Python to practice algorithmic thinking, parse data, automate repetitive tasks, and explore networking concepts.',
    topics: ['Scripting & File I/O', 'APIs & Requests', 'Automation Logic', 'Data Structures'],
    resources: [
      { label: 'Python Official Docs', url: 'https://docs.python.org/3/' },
      { label: 'Automate the Boring Stuff', url: 'https://automatetheboringstuff.com/' },
    ],
    defaultProgress: 35,
    futureGoal: 'Build clean, useful CLI utilities and learning scripts for security analysis.',
  },
  {
    id: 'cyber-fundamentals',
    title: 'Cybersecurity Fundamentals',
    stage: 'Core Security',
    description:
      'Studying the core mindset of information security: confidentiality, integrity, availability, threat modeling, and risk awareness.',
    topics: ['CIA Triad', 'Authentication vs Authorization', 'Common Threat Types', 'Security Hygiene'],
    resources: [
      { label: 'TryHackMe Pre-Security', url: 'https://tryhackme.com/' },
      { label: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
    ],
    defaultProgress: 20,
    futureGoal: 'Apply defensive security principles thoughtfully in every web and software project.',
  },
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking',
    stage: 'Offensive & Web',
    description:
      'Roadmap topic focused on learning responsible, authorized security testing methodologies inside isolated legal lab environments.',
    topics: ['Reconnaissance Concepts', 'Lab Environments', 'Methodology & Ethics', 'CTF Practice'],
    resources: [
      { label: 'Hack The Box Academy', url: 'https://academy.hackthebox.com/' },
      { label: 'PicoCTF', url: 'https://picoctf.org/' },
    ],
    defaultProgress: 10,
    futureGoal: 'Practice structured problem-solving safely in legal CTF and training labs.',
  },
  {
    id: 'web-security',
    title: 'Web Security',
    stage: 'Offensive & Web',
    description:
      'Connecting web development knowledge with security awareness by studying how common vulnerabilities occur and how to prevent them.',
    topics: ['OWASP Top 10', 'XSS & CSRF Concepts', 'Auth & Session Safety', 'Input Validation'],
    resources: [
      { label: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' },
      { label: 'OWASP Foundation', url: 'https://owasp.org/' },
    ],
    defaultProgress: 15,
    futureGoal: 'Design and review web applications with strong security defaults from day one.',
  },
  {
    id: 'vuln-assessment',
    title: 'Vulnerability Assessment',
    stage: 'Assessment & Tools',
    description:
      'Future learning focus on identifying misconfigurations, prioritizing risk severity, and documenting clear remediation steps.',
    topics: ['Asset Discovery', 'Risk Prioritization', 'Reporting Clarity', 'Remediation Verification'],
    resources: [
      { label: 'CVE Database', url: 'https://www.cve.org/' },
      { label: 'OWASP Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/' },
    ],
    defaultProgress: 5,
    futureGoal: 'Produce structured, honest vulnerability reports inside lab and sandbox setups.',
  },
  {
    id: 'security-tools',
    title: 'Security Tools',
    stage: 'Assessment & Tools',
    description:
      'Exploring industry-standard open-source tools used for network observation, web traffic inspection, and defensive learning.',
    topics: ['Wireshark (Concept)', 'Nmap (Lab Basics)', 'Burp Suite (Learning)', 'Git Security Hygiene'],
    resources: [
      { label: 'Wireshark Docs', url: 'https://www.wireshark.org/docs/' },
      { label: 'Nmap Reference Guide', url: 'https://nmap.org/book/man.html' },
    ],
    defaultProgress: 10,
    futureGoal: 'Understand how tools work beneath the surface rather than relying on them blindly.',
  },
];

import type { LearningArea } from './types';

export const CYBERSECURITY_ROADMAP: LearningArea[] = [
  {
    id: 'linux',
    title: 'Linux',
    stage: 'Foundation',
    description:
      'Hands-on exploration of Linux commands, filesystem navigation, permissions, and shell workflows inside Ubuntu and Kali Linux.',
    topics: [
      'Linux commands',
      'File management',
      'File permissions',
      'Ubuntu',
      'Kali Linux',
      'Bash basics',
    ],
    resources: [
      { label: 'Linux Journey', url: 'https://linuxjourney.com/' },
      { label: 'OverTheWire Bandit', url: 'https://overthewire.org/wargames/bandit/' },
    ],
    defaultProgress: 30,
    futureGoal: 'Work confidently in Linux environments for security labs, logs, and administration.',
  },
  {
    id: 'networking',
    title: 'Networking Fundamentals',
    stage: 'Foundation',
    description:
      'Studying how systems communicate over networks, analyzing addresses, DNS resolution, ports, protocols, and basic troubleshooting.',
    topics: [
      'IP addressing',
      'DNS',
      'Ports and protocols',
      'Client-server fundamentals',
      'Network troubleshooting',
    ],
    resources: [
      { label: 'Cisco Networking Basics', url: 'https://www.netacad.com/' },
      { label: 'Cloudflare Learning Center', url: 'https://www.cloudflare.com/learning/' },
    ],
    defaultProgress: 25,
    futureGoal: 'Read packet flows and diagnose network anomalies effectively in SOC workflows.',
  },
  {
    id: 'security-tools',
    title: 'Security Tools Explored',
    stage: 'Core Security',
    description:
      'Learning how common security tools behave in authorized lab environments to understand reconnaissance and surface exposure.',
    topics: ['Nmap', 'Subfinder', 'WPScan', 'Metasploit'],
    resources: [
      { label: 'Nmap Reference Guide', url: 'https://nmap.org/book/man.html' },
      { label: 'OWASP Foundation', url: 'https://owasp.org/' },
    ],
    defaultProgress: 20,
    futureGoal: 'Understand the underlying networking and risk concepts behind every tool used.',
  },
  {
    id: 'practical-learning',
    title: 'Practical Learning & Labs',
    stage: 'Offensive & Web',
    description:
      'Applying theory safely through guided labs, virtual machines, and authorized testing scenarios to see how misconfigurations happen.',
    topics: [
      'TryHackMe labs',
      'Virtual machines',
      'Linux security exercises',
      'FTP Misconfiguration Leading to Website Defacement lab',
      'Basic reconnaissance',
      'Authorized security testing concepts',
    ],
    resources: [
      { label: 'TryHackMe', url: 'https://tryhackme.com/' },
      { label: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' },
    ],
    defaultProgress: 25,
    futureGoal: 'Build consistent lab documentation habits and defensive root-cause analysis skills.',
  },
  {
    id: 'soc-blue-team',
    title: 'SOC Analyst / Blue Team Roadmap',
    stage: 'Assessment & Tools',
    description:
      'Future career roadmap focused on defensive monitoring, alert triage, log analysis, incident response concepts, and continuous improvement.',
    topics: [
      'Security monitoring concepts',
      'Log analysis & SIEM basics',
      'Incident triage mindset',
      'Defensive hardening',
    ],
    resources: [
      { label: 'TryHackMe SOC Level 1', url: 'https://tryhackme.com/' },
      { label: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
    ],
    defaultProgress: 10,
    futureGoal: 'Prepare steadily for an entry-level SOC Analyst / Blue Team role.',
  },
];

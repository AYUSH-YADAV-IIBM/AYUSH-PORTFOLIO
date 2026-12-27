export interface PortalFeatureGroup {
  id: 'client' | 'admin' | 'editor' | 'security';
  title: string;
  subtitle: string;
  accent: string;
  items: string[];
}

export interface TechGroup {
  category: string;
  items: string[];
}

export interface WorkflowStage {
  step: string;
  title: string;
  actor: string;
  detail: string;
}

export const PRIYATAM_CASE_STUDY = {
  title: 'PRIYATAM EDITS',
  category: 'Video Editing Studio | Digital Project Management',
  location: 'Rohtak, Haryana',
  role: 'Developer / Project Contributor',
  overview:
    'Priyatam Edits is a live website for a professional video-editing studio, supported by an online project-management platform. It organizes the complete client journey, from project enquiry and custom quotation to payment, editing, revisions and final delivery.',
  outcome:
    'Delivered a live service-business platform that organizes client projects and internal editor coordination in one structured system.',
  links: [
    {
      label: 'Main Website',
      url: 'https://priyatamedits.in/',
      note: 'Public studio site',
    },
    {
      label: 'Admin Portal',
      url: 'https://priyatamedits.in/admin.html',
      note: 'Staff administration',
    },
    {
      label: 'Editor Login',
      url: 'https://priyatamedits.in/editor-login.html',
      note: 'Assigned editor access',
    },
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/priyatam.cuts/',
      note: '@priyatam.cuts',
    },
  ],
  workflow: [
    {
      step: '01',
      title: 'Project Enquiry',
      actor: 'Client',
      detail: 'Visitor explores the studio site and submits an editing enquiry.',
    },
    {
      step: '02',
      title: 'Custom Quotation',
      actor: 'Admin',
      detail: 'Admin creates and manages a tailored project quotation for review.',
    },
    {
      step: '03',
      title: 'Payment',
      actor: 'Client & System',
      detail: 'Payment status tracked through integrated Cashfree and existing Razorpay flows.',
    },
    {
      step: '04',
      title: 'Editing & Assignment',
      actor: 'Admin & Editor',
      detail: 'Admin assigns the project to an editor account with ownership safeguards.',
    },
    {
      step: '05',
      title: 'Revisions',
      actor: 'Client & Editor',
      detail: 'Submitted editing work is reviewed and revision updates stay organized.',
    },
    {
      step: '06',
      title: 'Final Delivery',
      actor: 'Client',
      detail: 'Protected final delivery links are shared in the client project record.',
    },
  ] as WorkflowStage[],
  techStack: [
    {
      category: 'Frontend',
      items: ['HTML5', 'CSS3', 'JavaScript'],
    },
    {
      category: 'Backend & Database',
      items: ['Supabase', 'PostgreSQL'],
    },
    {
      category: 'Authentication & Security',
      items: ['Supabase Auth', 'Row Level Security (RLS)'],
    },
    {
      category: 'Server-side Functions',
      items: ['Supabase Edge Functions'],
    },
    {
      category: 'Integrations',
      items: ['Cashfree Payments', 'Resend Email', 'Existing Razorpay integration retained'],
    },
    {
      category: 'Tools & Hosting',
      items: ['Git', 'GitHub', 'GitHub Actions', 'GitHub Pages'],
    },
  ] as TechGroup[],
  portals: [
    {
      id: 'client',
      title: 'Client Portal',
      subtitle: 'Organized client visibility',
      accent: '#38bdf8',
      items: [
        'View project details',
        'View custom quotations',
        'Track payment status',
        'View revision updates',
        'Access final delivery links',
      ],
    },
    {
      id: 'admin',
      title: 'Admin Portal',
      subtitle: 'Central studio operations',
      accent: '#3b82f6',
      items: [
        'Manage clients',
        'Manage project requests',
        'Create and manage quotations',
        'Manage payments',
        'Manage coupons',
        'Manage notifications',
        'Manage editor accounts',
      ],
    },
    {
      id: 'editor',
      title: 'Editor Management',
      subtitle: 'Internal team coordination',
      accent: '#60a5fa',
      items: [
        'Admin-created editor accounts',
        'Assign projects to editors',
        'Review submitted editing work',
        'Track editor payouts',
        'Editor login and dashboard',
      ],
    },
    {
      id: 'security',
      title: 'Privacy & Security',
      subtitle: 'Database-level safeguards',
      accent: '#93c5fd',
      items: [
        'Role-based access permissions',
        'Database security policies',
        'Protected project information',
        'Assignment ownership safeguards',
        'Approval action protection',
        'Payout information protection',
      ],
    },
  ] as PortalFeatureGroup[],
  contributions: [
    'Integrated dedicated Admin, Client and Editor portal experiences.',
    'Implemented editor account creation.',
    'Added role and account-status checks.',
    'Implemented project assignment.',
    'Added delivery submission workflows.',
    'Implemented database safeguards for assignment ownership.',
    'Protected approval actions and payout information.',
    'Integrated payment workflows.',
    'Integrated email and notification workflows.',
    'Retained existing payment integrations.',
    'Deployed the editor workflow.',
    'Verified production pages.',
    'Verified Edge Function settings.',
    'Verified database security controls.',
  ],
  verification: {
    disclaimer:
      'Recorded project verification results supplied from the deployment record — not a new live audit.',
    deploymentStatus: 'Successful',
    commit: 'cdb9f80',
    actionsRunId: '51644139462',
    actionsResult: 'Success',
    pages: [
      { name: 'Admin Portal', status: 'HTTP 200' },
      { name: 'Editor Management', status: 'HTTP 200' },
      { name: 'Editor Login', status: 'HTTP 200' },
      { name: 'Editor Dashboard', status: 'HTTP 200' },
    ],
    edgeFunction: {
      name: 'editor-admin-action',
      status: 'ACTIVE',
      version: '1',
      jwtVerification: 'Enabled',
    },
    checksPassed: '72/72 passed',
    checksNote:
      'Automated regression and security checks recorded as passed; existing payment, coupon and communication functions reported unchanged.',
  },
};

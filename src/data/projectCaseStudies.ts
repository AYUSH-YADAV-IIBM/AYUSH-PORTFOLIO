export interface CaseStudySection {
  id: string;
  label: string;
  title: string;
  content?: string;
  bullets?: string[];
}

export interface CaseStudyStat {
  label: string;
  value: string;
  note?: string;
}

export interface CaseStudyWorkflowStep {
  step: string;
  title: string;
  actor: string;
  detail: string;
}

export interface RichProjectCaseStudy {
  projectId: string;
  badge: string;
  title: string;
  subtitle: string;
  tagline?: string;
  role: string;
  overview: string;
  notice?: {
    title: string;
    message: string;
  };
  links: {
    label: string;
    url: string;
    primary?: boolean;
  }[];
  stats?: {
    heading: string;
    disclaimer: string;
    items: CaseStudyStat[];
  };
  workflow?: {
    heading: string;
    steps: CaseStudyWorkflowStep[];
  };
  techStack: {
    category: string;
    items: string[];
  }[];
  featureGroups: {
    title: string;
    subtitle: string;
    items: string[];
  }[];
  sections: CaseStudySection[];
  contributions: string[];
  outcome: string;
}

export const RICH_PROJECT_CASE_STUDIES: Record<string, RichProjectCaseStudy> = {
  'nirmal-sweets': {
    projectId: 'nirmal-sweets',
    badge: 'Featured Case Study • Project 03',
    title: 'NIRMAL SWEETS & NAMKEEN',
    subtitle: 'Restaurant Technology | E-commerce | Management Platform',
    tagline: 'Since 1989 — A Taste of Tradition.',
    role: 'Developer / Full-Stack Project Builder',
    overview:
      'A modern restaurant ordering and management platform designed for Nirmal Sweets & Namkeen, built with a foundation for multi-restaurant operations. The platform aims to digitize storefront browsing, QR table ordering, cart workflows, order tracking, and kitchen coordination.',
    notice: {
      title: 'Verification & Demo Data Notice',
      message:
        'Live demo verified at https://demohotel11.netlify.app/. Public pages use seeded placeholder menu items and demo INR prices. Supabase migration v2.1 is recorded as executed; full end-to-end live payment/production fulfillment should only be treated as complete once verified.',
    },
    links: [
      {
        label: 'Open Live Demo',
        url: 'https://demohotel11.netlify.app/',
        primary: true,
      },
    ],
    stats: {
      heading: 'Confirmed Seeded Demo Data',
      disclaimer:
        'These figures represent seeded demo records for testing — not live customer or revenue statistics.',
      items: [
        { label: 'Demo Restaurant', value: '1', note: 'Nirmal Sweets & Namkeen' },
        { label: 'Categories', value: '5', note: 'Sweets, Namkeen, Bakery, Fast Food, Drinks' },
        { label: 'Tables', value: '6', note: 'T-01 through T-06' },
        { label: 'Demo QR Codes', value: '6', note: 'Table-specific ordering links' },
      ],
    },
    workflow: {
      heading: 'QR Table Ordering & Kitchen Workflow',
      steps: [
        {
          step: '01',
          title: 'Scan Table QR',
          actor: 'Customer',
          detail: 'Customer opens /scan or scans a table QR (/qr?table=T-01) to identify the table.',
        },
        {
          step: '02',
          title: 'Browse Menu',
          actor: 'Customer',
          detail: 'Filter and search the 14-item menu across 5 seeded categories.',
        },
        {
          step: '03',
          title: 'Customize & Cart',
          actor: 'Customer',
          detail: 'Select pack weight, packaging preference, kitchen notes, and demo promo codes.',
        },
        {
          step: '04',
          title: 'Order Tracking',
          actor: 'Customer',
          detail: 'View order status lookup UI on /track-order (Dine-In / Counter Pickup).',
        },
        {
          step: '05',
          title: 'Kitchen Display',
          actor: 'Staff Concept',
          detail: 'Kitchen staff interface route (/kitchen) designed for order status progression.',
        },
        {
          step: '06',
          title: 'Admin & Owner',
          actor: 'Authorized Staff',
          detail: 'Protected login UI (/owner, /admin) referencing database role verification.',
        },
      ],
    },
    techStack: [
      { category: 'Frontend', items: ['React', 'Vite', 'Responsive SPA'] },
      { category: 'Backend & Database', items: ['Supabase', 'PostgreSQL'] },
      { category: 'Auth & Schema', items: ['Supabase Auth', 'Database Migrations (v2.1)'] },
      { category: 'Hosting', items: ['Netlify (demohotel11.netlify.app)'] },
    ],
    featureGroups: [
      {
        title: 'Customer Storefront',
        subtitle: 'Public ordering demo UI',
        items: [
          'Restaurant homepage with intro splash (Skip Intro)',
          'Menu browsing & search across 14 demo items',
          '5 product categories & filter tabs',
          'Shopping cart with customization modal & demo promo codes',
          'My Orders & Track Order lookup UI',
          'Contact & store location section with embedded map',
        ],
      },
      {
        title: 'QR Table Ordering',
        subtitle: 'Table-specific flow',
        items: [
          'QR-code based table identification (/qr?table=T-01)',
          'Camera QR scanner interface (/scan)',
          'Table selector (T-01 to T-06 & Takeaway)',
          'Mobile-friendly digital menu experience',
        ],
      },
      {
        title: 'Kitchen Display System',
        subtitle: 'Staff coordination workflow',
        items: [
          'Kitchen order management route (/kitchen)',
          'Order status workflow concept',
          'Dedicated staff interface structure',
        ],
      },
      {
        title: 'Multi-Restaurant Architecture',
        subtitle: 'Scalable foundation concept',
        items: [
          'Restaurant-wise branding foundation',
          'Restaurant-specific menu and categories',
          'Multiple restaurant support structure',
          'Restaurant-specific tables and QR codes',
        ],
      },
      {
        title: 'Notifications (Concept)',
        subtitle: 'Planned communication workflow',
        items: [
          'WhatsApp notification integration concept',
          'Order status update communication flow',
          'Customer notification settings ready for future hookup',
        ],
      },
    ],
    sections: [
      {
        id: 'requirements',
        label: '01',
        title: 'Restaurant Business Requirements',
        content:
          'Modernize a traditional sweets and namkeen shop established in 1989 with a clean digital menu, transparent dine-in / counter-pickup ordering (no home delivery), table-aware QR ordering, and a future-ready structure for staff coordination.',
      },
      {
        id: 'architecture',
        label: '02',
        title: 'System Architecture & Database Structure',
        content:
          'Built as a React + Vite single-page application paired with a Supabase / PostgreSQL backend layer. Database schema migration v2.1 was recorded as executed to support restaurants, categories, menu items, tables, QR codes, and staff access models.',
        bullets: [
          'Clear separation between public demo browsing routes and authenticated staff routes.',
          'Seeded demo dataset: 1 restaurant, 5 categories, 6 tables, 6 demo QR codes.',
          'Frontend-backend live production sync should be verified before enabling real orders.',
        ],
      },
      {
        id: 'challenges',
        label: '03',
        title: 'Development Challenges & Solutions',
        bullets: [
          'SPA Routing on Static Hosting: Direct HTTP reloads to sub-routes (e.g., /cart, /track-order) require a Netlify redirect fallback rule to avoid 404 responses.',
          'Honest Demo Separation: Demo prices, promo codes, and sample items are explicitly labeled as placeholder demo data to prevent misleading visitors.',
          'Role Safety: Admin and owner portal flows rely on authenticated login UI and database role checks rather than exposing unauthenticated management actions.',
        ],
      },
    ],
    contributions: [
      'Designed and built the responsive customer storefront with intro splash and category browsing.',
      'Implemented the 14-item menu preview, customization modal, and cart UI with demo promo codes.',
      'Structured QR table selection, camera scanner UI, and order-tracking screens.',
      'Defined multi-restaurant schema foundation and executed Supabase migration v2.1.',
      'Separated verified live demo features from planned concepts (WhatsApp & live fulfillment).',
    ],
    outcome:
      'Delivered a working, publicly browsable restaurant ordering demo on Netlify that showcases QR table ordering, storefront UX, and a scalable multi-restaurant architecture foundation.',
  },

  'hotel-website': {
    projectId: 'hotel-website',
    badge: 'Project Case Study • Project 07',
    title: 'HOTEL WEBSITE',
    subtitle: 'Hospitality / Web Development',
    role: 'Web Developer',
    overview:
      'A web development project entry reserved for a modern hotel presentation website focused on clean digital branding, responsive browsing, and straightforward hospitality navigation.',
    notice: {
      title: 'Live URL Inspection Notice (Important)',
      message:
        'During live inspection, https://demohotel11.netlify.app/ currently renders the "Nirmal Sweets & Namkeen — Since 1989" restaurant ordering demo instead of a hotel rooms/accommodation website. No hotel room listings, image galleries, booking engines, or payment systems were invented here. Replace the live URL in src/data/projects.ts and src/data/projectCaseStudies.ts when a dedicated hotel deployment is published.',
    },
    links: [
      {
        label: 'Inspect Current URL',
        url: 'https://demohotel11.netlify.app/',
        primary: true,
      },
    ],
    techStack: [
      { category: 'Confirmed Hosting', items: ['Netlify (demohotel11.netlify.app)'] },
      { category: 'Verified Stack on URL', items: ['React', 'Vite', 'Supabase Bundle'] },
      { category: 'Hotel-Specific Code', items: ['Not present on current live URL'] },
    ],
    featureGroups: [
      {
        title: 'Documented Verification Scope',
        subtitle: 'Only confirmed details listed',
        items: [
          'Live URL responds HTTP 200 on Netlify',
          'Responsive mobile and desktop viewport rendering verified',
          'No hotel rooms, pricing, or accommodation gallery found on the current URL',
          'No hotel reservation backend or payment gateway claimed',
        ],
      },
      {
        title: 'Planned Hospitality Scope (To Verify)',
        subtitle: 'Not yet confirmed live',
        items: [
          'Hotel homepage & brand introduction',
          'Room and accommodation showcase',
          'Services, facilities & photo gallery',
          'Contact information & enquiry UI',
        ],
      },
    ],
    sections: [
      {
        id: 'objective',
        label: '01',
        title: 'Business Objective',
        content:
          'Provide a hospitality business with a clean, responsive digital presence so prospective guests can explore property information comfortably on desktop and mobile.',
      },
      {
        id: 'design',
        label: '02',
        title: 'Design & Branding',
        content:
          'Because the inspected URL currently serves Nirmal Sweets & Namkeen (warm cream, forest green, and amber theme), dedicated hotel design tokens and screenshots should be attached once the hotel build is deployed to its own URL.',
      },
      {
        id: 'challenges',
        label: '03',
        title: 'Challenges & Transparent Documentation',
        bullets: [
          'Subdomain Mismatch: The Netlify subdomain includes "demohotel11" while serving the Nirmal Sweets & Namkeen storefront.',
          'Integrity First: Unverified hotel features (rooms, availability, payments) are intentionally marked as pending rather than fabricated.',
        ],
      },
    ],
    contributions: [
      'Inspected the live Netlify deployment to verify actual implemented routes and UI.',
      'Documented the URL mismatch transparently without inventing booking or backend claims.',
      'Prepared a clean case-study template ready to receive the dedicated hotel deployment link.',
    ],
    outcome:
      'Maintained an honest, well-structured hospitality project entry in the portfolio gallery while keeping verified Nirmal Sweets & Namkeen functionality accurately separated.',
  },
};

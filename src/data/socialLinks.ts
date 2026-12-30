export type SocialPlatformId = 'instagram' | 'github' | 'email';

export interface SocialLinkItem {
  id: SocialPlatformId;
  name: string;
  handle: string;
  description: string;
  url: string;
  ctaLabel: string;
  external: boolean;
}

/**
 * Single source of truth for verified contact & social links.
 * LinkedIn placeholder is shown transparently in Contact without inventing a URL.
 */
export const VERIFIED_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@ayush_yadav___0',
    description: 'Follow my journey, creative updates, and everyday tech moments.',
    url: 'https://www.instagram.com/ayush_yadav___0/',
    ctaLabel: 'Visit Instagram',
    external: true,
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'AYUSH-YADAV-IIBM',
    description: 'Explore my code repositories, web projects, and ongoing experiments.',
    url: 'https://github.com/AYUSH-YADAV-IIBM',
    ctaLabel: 'Visit GitHub',
    external: true,
  },
  {
    id: 'email',
    name: 'Email',
    handle: 'ayushkumar8589@gmail.com',
    description: 'Reach out directly for collaborations, learning discussions, or opportunities.',
    url: 'mailto:ayushkumar8589@gmail.com',
    ctaLabel: 'Send Email',
    external: false,
  },
];

export const PRIMARY_EMAIL = 'ayushkumar8589@gmail.com';
export const PRIMARY_MAILTO = 'mailto:ayushkumar8589@gmail.com';

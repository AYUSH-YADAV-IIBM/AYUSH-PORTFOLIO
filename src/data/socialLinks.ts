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
 * Single source of truth for all verified social profiles.
 * Only verified accounts provided by Ayush Yadav are active here.
 *
 * Optional future slots (hidden until real URLs are provided):
 * - LinkedIn: add when URL is available
 * - YouTube: add when URL is available
 * - X (Twitter): add when URL is available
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
    handle: 'AYUSHKUMAR85890@GMAIL.COM',
    description: 'Reach out directly for collaborations, learning discussions, or opportunities.',
    url: 'mailto:AYUSHKUMAR85890@GMAIL.COM',
    ctaLabel: 'Send Email',
    external: false,
  },
];

export const PRIMARY_EMAIL = 'AYUSHKUMAR85890@GMAIL.COM';
export const PRIMARY_MAILTO = 'mailto:AYUSHKUMAR85890@GMAIL.COM';

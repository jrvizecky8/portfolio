export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: 'James Vizecky',
  title: 'James Vizecky - Frontend & Creative Developer',
  description:
    'Frontend and creative developer specializing in WordPress, custom interfaces, and scalable digital experiences. Selected work and case studies.',
  siteUrl: 'https://jamesvizecky.com',
  language: 'en',
  locale: 'en_US',
  dateLocale: 'en-US',
  socialImage: '/og-image.png',

  author: {
    name: 'James Vizecky',
    role: 'Frontend & Creative Developer',
    location: 'Minneapolis, Minnesota',
    email: 'jrvizecky@gmail.com',
  },

  /** The pill above the homepage headline. Set `enabled: false` to remove it. */
  availability: {
    enabled: true,
    label: 'Available for full-time opportunities & select projects',
  },

  /** The button at the end of the header and in the mobile menu. */
  action: { label: 'Get in touch', href: 'mailto:jrvizecky@gmail.com' },

  /** A PDF in `public/`, offered on the resume page. Leave empty to hide the button. */
  resumePdf: '',

  /** The banner and preferences dialog. Set `enabled: false` to remove both. */
  cookieConsent: {
    enabled: true,
  },

  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/james-vizecky/' },
    { label: 'GitHub', href: 'https://github.com/jrvizecky8' },
  ] satisfies NavLink[],
};

export const navigation: NavLink[] = [
  { label: 'Work', href: '/work/' },
  { label: 'About', href: '/about/' },
  { label: 'Resume', href: '/resume/' },
];

export const legalLinks: NavLink[] = [
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Terms', href: '/terms/' },
  { label: 'Cookies', href: '/cookies/' },
];

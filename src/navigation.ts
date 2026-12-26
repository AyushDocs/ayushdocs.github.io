import { getPermalink, getAsset, getBlogPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'About', href: getPermalink('/#about') },
    { text: 'Experience', href: getPermalink('/#experience') },
    { text: 'Projects', href: getPermalink('/#projects') },
    { text: 'Sessions', href: getPermalink('/sessions') },
    { text: 'Blog', href: getBlogPermalink() },
    { text: 'Contact', href: getPermalink('/contact') },
  ],
  actions: [{ text: 'Resume', href: getAsset('/AyushDubey.pdf'), target: '_blank', download: 'AyushDubey.pdf' }],
};

export const footerData = {
  links: [
    {
      title: 'Site',
      links: [
        { text: 'Home', href: getPermalink('/') },
        { text: 'About', href: getPermalink('/#about') },
        { text: 'Projects', href: getPermalink('/#projects') },
        { text: 'Sessions', href: getPermalink('/sessions') },
        { text: 'Blog', href: getBlogPermalink() },
        { text: 'Contact', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [{ text: 'India (IST)', href: getPermalink('/contact') }],
  socialLinks: [
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: 'https://github.com/AyushDocs' },
    { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://www.linkedin.com/in/ayushdocs' },
    { ariaLabel: 'LeetCode', icon: 'tabler:brand-leetcode', href: 'https://leetcode.com/u/ayushdocs' },
    { ariaLabel: 'Email', icon: 'tabler:mail', href: 'mailto:ayushalokdubey@gmail.com' },
  ],
  footNote: `© ${new Date().getFullYear()} Ayush Dubey · India`,
};

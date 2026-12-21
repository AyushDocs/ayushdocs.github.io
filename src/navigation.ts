import { getPermalink, getAsset, getBlogPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'About', href: getPermalink('/#about') },
    { text: 'Experience', href: getPermalink('/#experience') },
    { text: 'Projects', href: getPermalink('/#projects') },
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
        { text: 'Blog', href: getBlogPermalink() },
        { text: 'Contact', href: getPermalink('/contact') },
      ],
    },
    {
      title: 'Elsewhere',
      links: [
        { text: 'GitHub', href: 'https://github.com/AyushDocs' },
        { text: 'LinkedIn', href: 'https://www.linkedin.com/in/ayushdocs' },
        { text: 'LeetCode', href: 'https://leetcode.com/u/ayushdocs' },
        { text: 'Codeforces', href: 'https://codeforces.com/profile/ayushalokdubey' },
        { text: 'CodeChef', href: 'https://www.codechef.com/users/ayushdocs' },
        { text: 'AtCoder', href: 'https://atcoder.jp/users/AyushDocs' },
        { text: 'Resume (PDF)', href: getAsset('/AyushDubey.pdf') },
      ],
    },
  ],
  secondaryLinks: [{ text: 'Chandigarh, India', href: getPermalink('/contact') }],
  socialLinks: [
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: 'https://github.com/AyushDocs' },
    { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://www.linkedin.com/in/ayushdocs' },
    { ariaLabel: 'LeetCode', icon: 'tabler:brand-leetcode', href: 'https://leetcode.com/u/ayushdocs' },
    { ariaLabel: 'Codeforces', icon: 'tabler:code', href: 'https://codeforces.com/profile/ayushalokdubey' },
    { ariaLabel: 'CodeChef', icon: 'tabler:chef-hat', href: 'https://www.codechef.com/users/ayushdocs' },
    { ariaLabel: 'AtCoder', icon: 'tabler:letter-a', href: 'https://atcoder.jp/users/AyushDocs' },
    { ariaLabel: 'Email', icon: 'tabler:mail', href: 'mailto:ayushalokdubey@gmail.com' },
  ],
  footNote: `© ${new Date().getFullYear()} Ayush Dubey · Chandigarh, India`,
};

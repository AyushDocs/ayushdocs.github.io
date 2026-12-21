// LinkedIn posts shown on the home page, newest first.
//
// LinkedIn has no public API for personal profile posts and blocks profile
// scraping, so posts are loaded at runtime with LinkedIn's official embeds
// (https://www.linkedin.com/embed/feed/update/urn:li:activity:<id>).
//
// To add a post: open the post on LinkedIn, copy its URL, and add an entry
// below. `href` is that URL (used as the fallback link), and `activityId`
// is the long number near the end of the URL, before the trailing code.
export interface LinkedInPost {
  activityId: string;
  href: string;
}

export const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/ayushdocs';

export const linkedinPosts: LinkedInPost[] = [
  {
    activityId: '7477259656868986880',
    href: 'https://www.linkedin.com/posts/ayush-dubey~9997_hiii-there-actively-participated-in-multiple-activity-7477259656868986880-XLw-',
  },
];

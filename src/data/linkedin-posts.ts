// LinkedIn posts shown on the home page, newest first.
//
// LinkedIn has no public API for personal profile posts and blocks profile
// scraping, and its embed iframes are often blocked by browser tracking
// protection. So each post is rendered as a native card from the fields
// below, with a link to the post itself.
//
// To add a post: copy the post URL and its text, then add an entry.
// `activityId` is the long number near the end of the URL, `href` is the
// full post URL, and `text` is the post text shown on the card.
// Only add posts that are actually yours: an earlier entry was removed
// after it turned out to belong to a different person with the same name.
export interface LinkedInPost {
  activityId: string;
  href: string;
  text: string;
}

export const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/ayushdocs';

export const linkedinPosts: LinkedInPost[] = [];

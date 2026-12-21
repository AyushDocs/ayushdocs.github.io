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
export interface LinkedInPost {
  activityId: string;
  href: string;
  text: string;
}

export const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/ayushdocs';

export const linkedinPosts: LinkedInPost[] = [
  {
    activityId: '7477259656868986880',
    href: 'https://www.linkedin.com/posts/ayush-dubey~9997_hiii-there-actively-participated-in-multiple-activity-7477259656868986880-XLw-',
    text: 'Hiii there!! Actively participated in multiple hackathons organized by prestigious IITs, including IIT Hyderabad, IIT Kanpur, IIT Jodhpur and other prestigious institutes, where I collaborated on solving real-world problems, strengthened my problem-solving abilities, and gained hands-on experience in teamwork and innovation. ⛷️',
  },
];

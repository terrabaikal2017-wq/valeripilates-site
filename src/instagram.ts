/** Manual Instagram feed, newest first.
 * Covers are saved locally; no Instagram API or embed scripts are required.
 */
export type InstagramPost = {
  id: string;
  type?: "photo" | "reel";
  url: string;
  caption?: string;
  link?: string;
};

/** Draft refresh requested 25 Dec 2026.
 * The five links below are supplied by the studio; order is newest first.
 * IMPORTANT BEFORE DEPLOY: Replace post-1.jpg ... post-5.jpg with the
 * corresponding real cover images. Those files currently belong to the
 * previous posts and MUST NOT be published with these new links.
 * Confirm which posts are Reels and set type: "reel" for those entries.
 * When Sanity has social posts, it overrides this fallback list.
 */
export const instagramPosts: InstagramPost[] = [
  {
    id: "DhWnFleoyB_",
    type: "reel",
    caption: "Merry Christmas & happy holidays 🎄 Thank you for being with us. Wishing you a cozy, joyful season and lots of good moments ahead 🤍",
    url: "/images/social/post-1.jpg", // TODO: matching new cover required
    link: "https://www.instagram.com/p/DhWnFleoyB_/",
  },
  {
    id: "DhTDj5BiicS",
    type: "reel",
    caption: "Pilates first. Presents later 😌🎄",
    url: "/images/social/post-2.jpg", // TODO: matching new cover required
    link: "https://www.instagram.com/p/DhTDj5BiicS/",
  },
  {
    id: "DhQUVS6xOQt",
    type: "reel",
    caption: "Ho ho hold that plank 🎄 Little surprises are waiting for you at the studio this Christmas & New Year 🎁 See you on the reformer 🤍",
    url: "/images/social/post-3.jpg", // TODO: matching new cover required
    link: "https://www.instagram.com/p/DhQUVS6xOQt/",
  },
  {
    id: "Dg2a9AOiFh3",
    url: "/images/social/post-4.jpg", // TODO: matching new cover required
    link: "https://www.instagram.com/p/Dg2a9AOiFh3/",
  },
  {
    id: "Dgupqd4tKpr",
    type: "reel",
    caption: "Our arches got a little festive 🎀 Come see them in person this December 🤍",
    url: "/images/social/post-5.jpg", // TODO: matching new cover required
    link: "https://www.instagram.com/p/Dgupqd4tKpr/",
  },
];

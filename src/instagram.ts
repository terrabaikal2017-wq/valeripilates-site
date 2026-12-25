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
    url: "/images/social/post-1.jpg", // TODO: matching new cover required
    link: "https://www.instagram.com/p/DhWnFleoyB_/",
  },
  {
    id: "DhTDj5BiicS",
    url: "/images/social/post-2.jpg", // TODO: matching new cover required
    link: "https://www.instagram.com/p/DhTDj5BiicS/",
  },
  {
    id: "DhQUVS6xOQt",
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
    url: "/images/social/post-5.jpg", // TODO: matching new cover required
    link: "https://www.instagram.com/p/Dgupqd4tKpr/",
  },
];

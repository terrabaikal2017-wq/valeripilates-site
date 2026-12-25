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

/** Five manual posts chosen by the studio; newest first. */
export const instagramPosts: InstagramPost[] = [
  {
    id: "DhWnFleoyB_",
    type: "reel",
    caption: "Merry Christmas & happy holidays 🎄 Thank you for being with us. Wishing you a cozy, joyful season and lots of good moments ahead 🤍",
    url: "/images/social/DhWnFleoyB_.jpg",
    link: "https://www.instagram.com/p/DhWnFleoyB_/",
  },
  {
    id: "DhTDj5BiicS",
    type: "reel",
    caption: "Pilates first. Presents later 😌🎄",
    url: "/images/social/DhTDj5BiicS.jpg",
    link: "https://www.instagram.com/p/DhTDj5BiicS/",
  },
  {
    id: "DhQUVS6xOQt",
    type: "reel",
    caption: "Ho ho hold that plank 🎄 Little surprises are waiting for you at the studio this Christmas & New Year 🎁 See you on the reformer 🤍",
    url: "/images/social/DhQUVS6xOQt.jpg",
    link: "https://www.instagram.com/p/DhQUVS6xOQt/",
  },
  {
    id: "Dg2a9AOiFh3",
    type: "reel",
    url: "/images/social/Dg2a9AOiFh3.jpg",
    link: "https://www.instagram.com/p/Dg2a9AOiFh3/",
  },
  {
    id: "Dgupqd4tKpr",
    type: "reel",
    caption: "Our arches got a little festive 🎀 Come see them in person this December 🤍",
    url: "/images/social/Dgupqd4tKpr.jpg",
    link: "https://www.instagram.com/p/Dgupqd4tKpr/",
  },
];

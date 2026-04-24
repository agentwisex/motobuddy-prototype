import type { Post } from "@/lib/types";

export const posts: Post[] = [
  {
    id: "p_1",
    authorId: "u_2",
    authorName: "Rahim Khan",
    body: "Beautiful ride to Cox's Bazar this weekend! The new highway section is butter smooth.",
    likes: 124,
    comments: 18,
    postedAt: "2h",
  },
  {
    id: "p_2",
    authorId: "u_3",
    authorName: "Sadia Rahman",
    body: "Don't forget to check tire pressure before long rides. Mine was at 22 PSI this morning — nearly had a blowout.",
    likes: 87,
    comments: 23,
    postedAt: "5h",
  },
  {
    id: "p_3",
    authorId: "u_4",
    authorName: "Tanvir Ahmed",
    body: "New helmet arrived. Review coming soon 👌",
    likes: 45,
    comments: 6,
    postedAt: "1d",
  },
];

export const stories = [
  { id: "s_1", name: "Your Story", isSelf: true },
  { id: "s_2", name: "Rahim" },
  { id: "s_3", name: "Sadia" },
  { id: "s_4", name: "Tanvir" },
  { id: "s_5", name: "Meena" },
  { id: "s_6", name: "Arif" },
];

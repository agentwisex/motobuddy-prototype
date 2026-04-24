export type User = {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatarUrl?: string;
  bikeModel?: string;
  points: number;
  location: string;
};

export type Task = {
  id: string;
  title: string;
  date: string;
  time?: string;
  completed: boolean;
};

export type HelpRequest = {
  id: string;
  requesterName: string;
  title: string;
  description: string;
  distanceMeters: number;
  offeredTaka: number;
  postedMinutesAgo: number;
  photoUrl?: string;
};

export type Post = {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatarUrl?: string;
  body: string;
  photoUrl?: string;
  likes: number;
  comments: number;
  postedAt: string;
};

export type Helmet = {
  id: string;
  title: string;
  brand: string;
  priceTaka: number;
  conditionLabel: string;
  photoUrl: string;
  sellerId: string;
};

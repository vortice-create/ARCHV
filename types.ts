export interface User {
  id: string;
  username: string;
  handle: string;
  avatarUrl?: string;
  bio?: string;
  collectionCount: number;
}

export interface Reactions {
  fire: number;
  love: number;
  need: number;
  want: number;
}

export interface Post {
  id: string;
  userId: string;
  type: 'image' | 'poll';
  imageUrl?: string;
  caption?: string;
  timestamp: string;
  reactions: Reactions;
  // Poll specific
  pollQuestion?: string;
  pollOptions?: {
    optionA: string;
    optionB: string;
    votesA: number;
    votesB: number;
    imageA?: string;
    imageB?: string;
  };
}

export type ViewState = 'FEED' | 'FIT_CHECK' | 'UPLOAD' | 'MY_ARCHV';
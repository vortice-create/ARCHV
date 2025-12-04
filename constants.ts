import { Post, User } from './types';

export const MOCK_USERS: Record<string, User> = {
  'u1': {
    id: 'u1',
    username: 'SoleSurvivor',
    handle: '@solesurvivor',
    collectionCount: 142,
    bio: 'ARCHIVING HEAT SINCE 99.'
  },
  'u2': {
    id: 'u2',
    username: 'Archivist_01',
    handle: '@archivist_01',
    collectionCount: 89,
    bio: 'STRICTLY VINTAGE.'
  },
  'u3': {
    id: 'u3',
    username: 'TokyoKicks',
    handle: '@tokyokicks',
    collectionCount: 312,
    bio: 'SHIBUYA ROTATION.'
  }
};

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    type: 'image',
    imageUrl: 'https://picsum.photos/800/800?random=1',
    caption: 'OFF-WHITE JORDAN 1 "CHICAGO" // DECONSTRUCTED.',
    timestamp: '2H AGO',
    reactions: { fire: 420, love: 120, need: 55, want: 89 }
  },
  {
    id: 'p2',
    userId: 'u3',
    type: 'poll',
    pollQuestion: 'DATE NIGHT ROTATION',
    pollOptions: {
      optionA: 'J4 BRED',
      optionB: 'J11 CONCORD',
      votesA: 65,
      votesB: 35,
      imageA: 'https://picsum.photos/400/400?random=2',
      imageB: 'https://picsum.photos/400/400?random=3'
    },
    timestamp: '4H AGO',
    reactions: { fire: 12, love: 5, need: 2, want: 10 }
  },
  {
    id: 'p3',
    userId: 'u2',
    type: 'image',
    imageUrl: 'https://picsum.photos/800/1000?random=4',
    caption: '1985 NATURAL AGING process. CRACKED LEATHER DETAILS.',
    timestamp: '6H AGO',
    reactions: { fire: 890, love: 340, need: 112, want: 200 }
  },
  {
    id: 'p4',
    userId: 'u1',
    type: 'image',
    imageUrl: 'https://picsum.photos/800/800?random=5',
    caption: 'DUNK LOW "PIGEON" NYC.',
    timestamp: '12H AGO',
    reactions: { fire: 110, love: 45, need: 22, want: 15 }
  }
];

export const MY_COLLECTION_IMAGES = [
  'https://picsum.photos/400/400?random=10',
  'https://picsum.photos/400/400?random=11',
  'https://picsum.photos/400/400?random=12',
  'https://picsum.photos/400/400?random=13',
  'https://picsum.photos/400/400?random=14',
  'https://picsum.photos/400/400?random=15',
  'https://picsum.photos/400/400?random=16',
  'https://picsum.photos/400/400?random=17',
  'https://picsum.photos/400/400?random=18',
];
// All editable copy lives here.

export const SITE = {
  brand: 'PähkinÄiä',
  domain: 'casheweverythingaroundme.com',
  /** Text and emoji on every tear-off tab */
  tab: { text: 'DEEZ', emoji: '🥜' },
  instagram: 'tiketti',
};

export type Track = {
  name: string;
  /** Shown like a track length, e.g. "1:30" */
  time: string;
  /** Path under /public, e.g. "/photos/cashew.jpg" */
  photo?: string;
};

export const SIDES: { side: string; tracks: Track[] }[] = [
  {
    side: 'A',
    tracks: [
      { name: 'Cashew', time: '1:30', photo: '/photos/cashews-smoked.jpg' },
      {
        name: 'Pitmaster P',
        time: '2:12',
        photo: '/photos/pitmaster-selfie.jpg',
      },
    ],
  },
  {
    side: 'B',
    tracks: [
      {
        name: 'Hickory Heat',
        time: '1:27',
        photo: '/photos/cashews-on-grill.jpg',
      },
      {
        name: "Cold Smokin'",
        time: '3:04',
        photo: '/photos/smoker-in-snow.jpg',
      },
    ],
  },
];

export const LINER_NOTES = [
  'Recorded live in a backyard smoker.',
  'Indie production. Real wood, no shortcuts.',
  'Produced, smoked and salted by PähkinÄiä.',
];

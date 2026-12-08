export const NOTE = {
  title: "Happy Birthday, Veduuu! 🥳🎉",
  paragraphs: [
    "I don't have a lot of words this year, because you already know how much your friendship means to me and how grateful I am to have you in my corner. 💛",
    "You make the world a better place, and somehow you can make any bad day bearable. Thank you for being the kind of friend who shows up, laughs at my worst jokes, and stays through everything. I just wish to see you soon and hug you the tightest. 🤗 Miss you, Vedu.",
    "Wishing you an amazing year ahead, full of good things and great achievements. Keep spreading your shine wherever you walk. ✨",
  ],
  signoff: "Happiest Birthday, Vedu! Your friend, always 🤗",
};

export const TONES = {
  pink: "#ecc9d2",
  peach: "#f0dccb",
  lilac: "#e2dcf0",
  green: "#d6e5da",
  cream: "#efe9d9",
  blue: "#dbe6ef",
};

/* ---------------------------------------------------------------
   Letter-page photos
   Every polaroid on the letter page is a "slot" that slowly fades
   through its own set of photos from /public/phutu (1.jpeg … 43.jpeg).
   Change PHOTO_COUNT if you add / remove photos in that folder.
---------------------------------------------------------------- */
const PHOTO_COUNT = 43;
const EXT = "jpeg";

const CAPTIONS = [
  "my favorite human",
  "partner in crime",
  "good times",
  "pure joy",
  "best day",
  "always laughing",
  "core memory",
  "sunshine",
  "ride or die",
  "friends forever",
  "chaos & giggles",
  "so grateful for you",
];

// tone + tilt for each of the 11 polaroids (3 left, 3 right, 5 in the row)
const SLOT_META = [
  { tone: "pink", rot: -4 },
  { tone: "peach", rot: 3 },
  { tone: "lilac", rot: -3 },
  { tone: "lilac", rot: 4 },
  { tone: "green", rot: -3 },
  { tone: "cream", rot: 4 },
  { tone: "pink", rot: -3 },
  { tone: "green", rot: 2 },
  { tone: "lilac", rot: -2 },
  { tone: "cream", rot: 3 },
  { tone: "blue", rot: -2 },
];

const SLOTS = SLOT_META.map((meta, k) => {
  const photos = [];
  for (let n = k + 1; n <= PHOTO_COUNT; n += SLOT_META.length) {
    photos.push({
      n,
      file: `${n}.${EXT}`,
      src: `/phutu/${n}.${EXT}`,
      caption: CAPTIONS[(n - 1) % CAPTIONS.length],
      tone: meta.tone,
      rot: meta.rot,
    });
  }
  return { id: k, ...meta, photos };
});

export const LEFT = SLOTS.slice(0, 3);
export const RIGHT = SLOTS.slice(3, 6);
export const ROW = SLOTS.slice(6);
export const ALL_PHOTOS = SLOTS.flatMap((s) => s.photos);

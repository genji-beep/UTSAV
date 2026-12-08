import MEDIA from "virtual:memories";
import captions from "./memories/captions.json";
import { TONES, ALL_PHOTOS } from "./letterData.js";

export const VIDEO_RE = /\.(mp4|webm|mov|m4v)$/i;

const TONE_CYCLE = ["pink", "lilac", "green", "peach", "blue", "lilac", "green", "cream", "pink"];
const ROT_CYCLE = [-3, 2, -2, 3, -1.5, 2.5, -2.5, 1.5, -3.5, 3];
const CAPTION_CYCLE = [
  "a favorite little moment",
  "a tiny bit of magic",
  "keep this one close",
  "a little piece of happiness",
  "another good one",
  "a pocketful of smiles",
  "a moment to treasure",
  "friends being friends",
  "one for the scrapbook",
  "golden hour magic",
  "a smile worth keeping",
  "a little memory, a lot of laughs",
  "a snapshot of joy",
  "a little piece of our story",
  "a moment frozen in time",
];

export const fileOf = (src = "") => {
  const last = src.split("?")[0].split("/").pop();
  try {
    return decodeURIComponent(last);
  } catch {
    return last;
  }
};

const letterMeta = Object.fromEntries(ALL_PHOTOS.map((ph) => [ph.file, ph]));

export function buildItems() {
  return MEDIA.map((f, i) => {
    const meta = captions[f.name] || {};
    const fromLetter = letterMeta[f.name] || {};
    const tone = meta.tone || fromLetter.tone;
    return {
      ...f,
      i,
      isVideo: VIDEO_RE.test(f.name),
      caption: meta.caption || fromLetter.caption || CAPTION_CYCLE[i % CAPTION_CYCLE.length],
      date: meta.date || "",
      tone: tone && TONES[tone] ? tone : TONE_CYCLE[i % TONE_CYCLE.length],
      rot: ROT_CYCLE[i % ROT_CYCLE.length],
    };
  });
}
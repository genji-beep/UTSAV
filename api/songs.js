// Vercel serverless function (Node). Lists audio files placed in /public/songs.
// GET /api/songs -> { songs: [{ name, url }] }
import { readdir } from "node:fs/promises";
import path from "node:path";

const AUDIO_EXT = new Set([".mp3", ".wav", ".ogg", ".m4a", ".aac", ".flac"]);

export default async function handler(_req, res) {
  try {
    const dir = path.join(process.cwd(), "public", "songs");
    const files = await readdir(dir);
    const songs = files
      .filter((f) => AUDIO_EXT.has(path.extname(f).toLowerCase()))
      .sort()
      .map((f) => ({
        name: path.basename(f, path.extname(f)),
        url: `/songs/${encodeURIComponent(f)}`,
      }));
    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate");
    res.status(200).json({ songs });
  } catch {
    res.status(200).json({ songs: [] });
  }
}

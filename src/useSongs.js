import { useEffect, useState } from "react";

const FALLBACK = [{ name: "bruno", url: "/songs/bruno.mp3" }];

export default function useSongs() {
  const [songs, setSongs] = useState([]);
  useEffect(() => {
    fetch("/api/songs")
      .then((r) => {
        const isJson = (r.headers.get("content-type") || "").includes("json");
        if (!r.ok || !isJson) throw new Error("songs API unavailable");
        return r.json();
      })
      .then((d) => setSongs(d.songs?.length ? d.songs : FALLBACK))
      .catch(() => setSongs(FALLBACK));
  }, []);
  return songs;
}
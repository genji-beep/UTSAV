import { useEffect, useRef, useState } from "react";
import useSongs from "./useSongs.js";

export default function useMusic() {
  const songs = useSongs();
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const src = songs.length ? songs[0].url : undefined;

  // Keep `playing` in sync with the real <audio> element state.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const sync = () => setPlaying(!audio.paused);
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);

    return () => {
      audio.pause();
      audio.removeEventListener("play", sync);
      audio.removeEventListener("pause", sync);
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (audio.paused) await audio.play();
      else audio.pause();
    } catch (error) {
      console.error("Audio could not play:", error);
    }
  };

  return { audioRef, src, musicOn: playing, toggleMusic };
}

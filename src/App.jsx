import { useCallback, useEffect, useRef, useState } from "react";

import IntroPage from "./components/Intropage.jsx";
import LetterPage from "./components/Letterpage.jsx";
import MemoriesPage from "./components/Memoriespage.jsx";
import SlideshowPage from "./components/Slideshowpage.jsx";
import BirthdayLoader from "./components/BirthdayLoader.jsx";
import useMusic from "./useMusic.js";

export default function App() {
  const [stage, setStage] = useState("loading");
  const [page, setPage] = useState("intro");
  const [slide, setSlide] = useState({ file: null, from: "memories" });

  const { audioRef, src, musicOn, toggleMusic } = useMusic();

  const savedScroll = useRef(0);
  const prevPage = useRef(page);

  useEffect(() => {
    const returning = prevPage.current === "slideshow" && page !== "slideshow";
    prevPage.current = page;
    if (returning) {
      requestAnimationFrame(() => window.scrollTo(0, savedScroll.current));
    } else {
      window.scrollTo(0, 0);
    }
  }, [page]);

  const openSlideshow = (file, from) => {
    savedScroll.current = window.scrollY;
    setSlide({ file, from });
    setPage("slideshow");
  };
  const closeSlideshow = () => setPage(slide.from);

  const ducked = useRef(false);
  const duckMusic = useCallback(
    (on) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (on) {
        if (!audio.paused) {
          ducked.current = true;
          audio.pause();
        }
      } else if (ducked.current) {
        ducked.current = false;
        audio.play().catch(() => {});
      }
    },
    [audioRef]
  );

  const music = {
    musicOn,
    onToggleMusic: toggleMusic,
  };

  const startMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      await audio.play();
    } catch (error) {
      console.error("Could not start music:", error);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" />

      {stage !== "loading" && page === "intro" && (
        <IntroPage
          {...music}
          onOpen={() => setPage("letter")}
        />
      )}

      {stage !== "loading" && page === "letter" && (
        <LetterPage
          {...music}
          onBack={() => setPage("intro")}
          onNext={() => setPage("memories")}
          onOpenMedia={(file) => openSlideshow(file, "letter")}
        />
      )}

      {stage !== "loading" && page === "memories" && (
        <MemoriesPage
          {...music}
          onBack={() => setPage("letter")}
          onOpenMedia={(file) => openSlideshow(file, "memories")}
        />
      )}

      {stage !== "loading" && page === "slideshow" && (
        <SlideshowPage
          {...music}
          startFile={slide.file}
          onClose={closeSlideshow}
          onDuck={duckMusic}
        />
      )}

      {stage !== "done" && (
        <BirthdayLoader
          onStartMusic={startMusic}
          onReveal={() => setStage("revealing")}
          onDone={() => setStage("done")}
        />
      )}
    </>
  );
}
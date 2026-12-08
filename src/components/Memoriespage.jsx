import { useEffect, useMemo, useRef, useState } from "react";
import { A, asset, BalloonWord, Confetti, HAPPY } from "./shared.jsx";
import MusicToggle from "./musicToggle.jsx";
import { TONES } from "../letterData.js";
import { buildItems } from "../memoryItems.js";
import "../letter.css";
import "../memories.css";

const EXTRA = { cake: "cake.png", tulips: "tulips.png", catBouquet: "cat-bouquet.png" };
const extra = (k) => A + EXTRA[k];

let hintSeen = false;

function Dots({ active = 2, total = 3, className = "" }) {
  return (
    <div className={`dots ${className}`} role="img" aria-label={`Page ${active + 1} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i === active ? "on" : ""} />
      ))}
    </div>
  );
}

function MemoryCard({ item, delay, onOpen }) {
  const figRef = useRef(null);
  const vidRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.play().catch(() => {});
  }, [failed]);

  useEffect(() => {
    const el = figRef.current;
    const v = vidRef.current;
    if (!el || !v || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [failed]);

  const n = String(item.i + 1).padStart(2, "0");

  return (
    <figure
      ref={figRef}
      className="mem"
      style={{ "--rot": `${item.rot}deg`, "--tone": TONES[item.tone], "--d": `${delay}s` }}
    >
      <button
        type="button"
        className="mem-frame"
        onClick={() => onOpen(item.name)}
        aria-label={`Open memory ${n}`}
      >
        <span className="mem-ph" aria-hidden="true">✧</span>
        {!failed &&
          (item.isVideo ? (
            <video
              ref={vidRef}
              src={`${item.src}#t=0.001`}
              muted
              autoPlay
              loop
              playsInline
              disablePictureInPicture
              controlsList="nodownload noremoteplayback"
              preload="auto"
              onError={() => setFailed(true)}
            />
          ) : (
            <img
              src={item.src}
              alt={`Memory ${n}`}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
            />
          ))}

        <span className="mem-open" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
          </svg>
        </span>
      </button>
      <figcaption>{item.caption}</figcaption>
      <div className="mem-meta" aria-hidden="true">
        <span>{item.isVideo ? "VIDEO" : "PHOTO"}</span>
        <span>{item.date || `MEMORY ${n}`}</span>
      </div>
    </figure>
  );
}

export default function MemoriesPage({ musicOn, onToggleMusic, onBack, onOpenMedia }) {
  const items = useMemo(buildItems, []);

  const open = (file) => {
    hintSeen = true;
    onOpenMedia?.(file);
  };

  return (
    <div className="page l2 l3">
      <div className="texture" aria-hidden="true" />
      <div className="keepsake-border" aria-hidden="true" />
      <Confetti />

      <header className="masthead">
        <p className="greeting">for you, my best friend ✧</p>
        <Dots active={2} className="dots-top" />
        <MusicToggle on={musicOn} onToggle={onToggleMusic} />
      </header>

      <main className="l2-main">
        <section className="l2-hero">
          <img className="l2-deco l2-bow" src={asset("bow")} alt="" />
          <img className="l2-deco l2-heart" src={asset("heart")} alt="" />
          <BalloonWord letters={HAPPY} startDelay={0.2} label="Happy" />
          <p className="mem-over">✧ EVER SINCE WE BECAME FRIENDS ✧</p>
          <h1 className="mem-title">Little moments, kept forever.</h1>
          <p className="l2-caption">
            <span className={hintSeen ? "" : "mem-tapcap"}>tap any portrait to open it ✧</span>
          </p>
        </section>

        <div className="l2-wrap">
          <section className="mem-stage" aria-label="Memories">
            <img className="l2-deco mem-deco mem-cat" src={extra("catBouquet")} alt="" />
            <img className="l2-deco mem-deco mem-cake" src={extra("cake")} alt="" />
            <img className="l2-deco mem-deco mem-tulips" src={extra("tulips")} alt="" />
            <img className="l2-deco mem-deco mem-shades" src={asset("catShades")} alt="" />
            <img className="l2-deco mem-deco mem-bow" src={asset("bow")} alt="" />
            <img className="l2-deco mem-deco mem-ribbon" src={asset("ribbon")} alt="" />

            {items.length ? (
              <div className="mem-grid">
                {items.map((it) => (
                  <MemoryCard
                    key={it.name}
                    item={it}
                    delay={Math.min(0.5 + it.i * 0.08, 1.6)}
                    onOpen={open}
                  />
                ))}
              </div>
            ) : (
              <p className="mem-empty">
                add photos &amp; videos to <code>public/phutu</code> and they'll appear here ✧
              </p>
            )}
          </section>
        </div>

        <nav className="l2-nav" aria-label="Page navigation">
          <button className="l2-btn l2-btn-ghost" type="button" onClick={onBack}>← back</button>
          <Dots active={2} />
          <span className="mem-eof" aria-hidden="true">the end ✧</span>
        </nav>

        <footer className="l2-foot">
          <img className="l2-deco l2-cat-l" src={asset("catShades")} alt="" />
          <img className="l2-deco l2-cat-r" src={asset("cat")} alt="" />
          <p className="l2-pg">3 / 3</p>
          <img className="l2-foot-bow" src={asset("bow")} alt="" />
          <p className="l2-foot-text">Make a wish. Keep the memories.</p>
        </footer>
      </main>
    </div>
  );
}
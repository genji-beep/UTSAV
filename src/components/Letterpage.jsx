import { useEffect, useRef, useState } from "react";
import { asset, BalloonWord, Confetti, HAPPY, BIRTHDAY } from "./shared.jsx";
import MusicToggle from "./musicToggle.jsx";
import { NOTE, TONES, LEFT, RIGHT, ROW } from "../letterData.js";
import "../letter.css";

function Dots({ active = 1, total = 3, className = "" }) {
  return (
    <div className={`dots ${className}`} role="img" aria-label={`Page ${active + 1} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i === active ? "on" : ""} />
      ))}
    </div>
  );
}

const FIRST_CHANGE = 2600; // ms before a polaroid swaps for the first time
const HOLD = 4200; // ms each photo stays before the next fade starts

/* One polaroid that slowly cross-fades (fade out + fade in) through its own set of photos. */
function Polaroid({ slot, order = 0, delay = 0, onOpen, children }) {
  const photos = slot.photos;
  const total = photos.length;
  const [idx, setIdx] = useState(0);
  const [broken, setBroken] = useState(() => new Set());
  const mounted = useRef(new Set([0, total > 1 ? 1 : 0]));

  // Only mount the current + next photo (and any already shown) so we don't download everything at once.
  mounted.current.add(idx);
  mounted.current.add((idx + 1) % total);

  useEffect(() => {
    if (total < 2) return;
    // staggered so the polaroids never all change at the same moment
    const hold = HOLD + ((order * 370) % 1600);
    let timer = setTimeout(function tick() {
      setIdx((i) => (i + 1) % total);
      timer = setTimeout(tick, hold);
    }, FIRST_CHANGE + order * 430);
    return () => clearTimeout(timer);
  }, [total, order]);

  const current = photos[idx];

  return (
    <figure
      className="pol"
      style={{ "--rot": `${slot.rot}deg`, "--tone": TONES[slot.tone], "--d": `${delay}s` }}
    >
      <div
        className="pol-frame"
        role="button"
        tabIndex={0}
        aria-label={`Open memory ${current.n}`}
        onClick={() => onOpen?.(current.file)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen?.(current.file);
          }
        }}
      >
        <span className="pol-ph" aria-hidden="true">✧</span>
        {photos.map(
          (ph, i) =>
            mounted.current.has(i) &&
            !broken.has(i) && (
              <img
                key={ph.n}
                className={`pf-img${i === idx ? " on" : ""}`}
                src={ph.src}
                alt={i === idx ? `Memory ${ph.n}` : ""}
                aria-hidden={i === idx ? undefined : "true"}
                decoding="async"
                onError={() => setBroken((b) => new Set(b).add(i))}
              />
            )
        )}
      </div>
      <figcaption>
        <span key={current.n} className="pol-cap">{current.caption}</span>
      </figcaption>
      {children}
    </figure>
  );
}

export default function LetterPage({ musicOn, onToggleMusic, onBack, onNext, onOpenMedia }) {
  return (
    <div className="page l2">
      <div className="texture" aria-hidden="true" />
      <div className="keepsake-border" aria-hidden="true" />
      <Confetti />

      <header className="masthead">
        <p className="greeting">for you, my best friend ✧</p>
        <Dots active={1} className="dots-top" />
        <MusicToggle on={musicOn} onToggle={onToggleMusic} />
      </header>

      <main className="l2-main">
        <section className="l2-hero">
          <img className="l2-deco l2-bow" src={asset("bow")} alt="" />
          <img className="l2-deco l2-heart" src={asset("heart")} alt="" />
          <img className="l2-deco l2-ribbon" src={asset("ribbon")} alt="" />
          <BalloonWord letters={HAPPY} startDelay={0.2} label="Happy" />
          <BalloonWord letters={BIRTHDAY} startDelay={0.6} label="Birthday" />
          <p className="l2-caption">today is all about you ✧</p>
        </section>

        <div className="l2-wrap">
          <section className="stage">
            <span className="deco spark l2-s1">✧</span>
            <span className="deco spark l2-s2">✧</span>
            <span className="deco dot l2-d1" />
            <img className="l2-deco l2-bow-mid" src={asset("bow")} alt="" />
            <img className="l2-deco l2-heart l2-heart-mid" src={asset("heart")} alt="" />

            <div className="col col-l">
              {LEFT.map((slot, i) => (
                <Polaroid key={slot.id} slot={slot} order={slot.id} delay={0.9 + i * 0.12} onOpen={onOpenMedia}>
                  {i === 2 && <img className="l2-deco l2-shades" src={asset("catShades")} alt="" />}
                </Polaroid>
              ))}
            </div>

            <article className="letter">
              <div className="letter-top" aria-hidden="true">
                <span>A LETTER FOR YOU</span>
                <span>✧</span>
              </div>
              <h1 className="letter-title">{NOTE.title}</h1>
              {NOTE.paragraphs.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
              <p className="letter-sign">{NOTE.signoff}</p>
            </article>

            <div className="col col-r">
              {RIGHT.map((slot, i) => (
                <Polaroid key={slot.id} slot={slot} order={slot.id} delay={1.0 + i * 0.12} onOpen={onOpenMedia}>
                  {i === 1 && (
                    <>
                      <img className="l2-deco l2-cat" src={asset("cat")} alt="" />
                      <img className="l2-deco l2-ribbon-sm" src={asset("ribbon")} alt="" />
                    </>
                  )}
                </Polaroid>
              ))}
            </div>
          </section>

          <section className="l2-mem" aria-label="More memories">
            <img className="l2-deco l2-mem-bow" src={asset("bow")} alt="" />
            <img className="l2-deco l2-heart l2-mem-heart" src={asset("heart")} alt="" />
            <img className="l2-deco l2-mem-ribbon" src={asset("ribbon")} alt="" />
            <p className="l2-label">little memories ✧</p>
            <div className="l2-row">
              {ROW.map((slot, i) => (
                <Polaroid key={slot.id} slot={slot} order={slot.id} delay={1.3 + i * 0.1} onOpen={onOpenMedia} />
              ))}
            </div>
          </section>
        </div>

        <nav className="l2-nav" aria-label="Page navigation">
          <button className="l2-btn l2-btn-ghost" type="button" onClick={onBack}>← back</button>
          <Dots active={1} />
          <button className="l2-btn l2-btn-solid" type="button" onClick={onNext}>next ✧</button>
        </nav>

        <footer className="l2-foot">
          <img className="l2-deco l2-cat-l" src={asset("catShades")} alt="" />
          <img className="l2-deco l2-cat-r" src={asset("cat")} alt="" />
          <p className="l2-pg">2 / 3</p>
          <img className="l2-foot-bow" src={asset("bow")} alt="" />
          <p className="l2-foot-text">Make a wish. Keep the memories.</p>
        </footer>
      </main>
    </div>
  );
}
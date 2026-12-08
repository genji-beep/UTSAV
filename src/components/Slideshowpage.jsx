import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { asset, BalloonWord, Confetti, HAPPY } from "./shared.jsx";
import MusicToggle from "./musicToggle.jsx";
import { TONES } from "../letterData.js";
import { buildItems } from "../memoryItems.js";
import "../letter.css";
import "../memories.css";
import "../slideshow.css";

const svgProps = { viewBox: "0 0 24 24", width: 18, height: 18, "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const IconPrev = () => <svg {...svgProps}><path d="M15 5l-7 7 7 7" /></svg>;
const IconNext = () => <svg {...svgProps}><path d="M9 5l7 7-7 7" /></svg>;
const IconPlay = () => <svg {...svgProps} fill="currentColor" stroke="none"><path d="M8 5.5v13l11-6.5z" /></svg>;
const IconPause = () => <svg {...svgProps} fill="currentColor" stroke="none"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" /></svg>;
const IconSound = () => <svg {...svgProps}><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" /><path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11" /></svg>;
const IconMute = () => <svg {...svgProps}><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" /><path d="M16 9.5l5 5M21 9.5l-5 5" /></svg>;

const THUMB = 66;
const STEP = THUMB + 12;
const SPEED = 0.035;

function ThumbStrip({ items, idx, onPick }) {
  const wrapRef = useRef(null);
  const nodes = useRef([]);
  const off = useRef(0);
  const paused = useRef(false);
  const idxRef = useRef(idx);
  idxRef.current = idx;
  const reduced = useMemo(
    () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    []
  );
  const N = items.length;
  const reps = Math.max(1, Math.ceil(1300 / (Math.max(N, 1) * STEP)));
  const slots = N * reps;

  const layout = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const period = slots * STEP;
    for (let i = 0; i < slots; i++) {
      const el = nodes.current[i];
      if (!el) continue;
      const x = ((((i * STEP + off.current) % period) + period) % period) - STEP;
      el.style.transform = `translate3d(${x}px,0,0)`;
    }
  }, [slots]);

  const centre = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    off.current = wrap.clientWidth / 2 - THUMB / 2 + STEP - idxRef.current * STEP;
    layout();
  }, [layout]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || !N) return;
    centre();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(layout) : null;
    ro?.observe(wrap);
    if (reduced) return () => ro?.disconnect();

    let raf;
    let last = performance.now();
    const tick = (t) => {
      const dt = Math.min(t - last, 64);
      last = t;
      if (!paused.current) off.current += dt * SPEED;
      layout();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, [N, reduced, layout, centre]);

  useEffect(() => {
    if (reduced) centre();
  }, [idx, reduced, centre]);

  const pause = () => { paused.current = true; };
  const resume = () => { paused.current = false; };

  return (
    <div
      className="ss-strip"
      ref={wrapRef}
      onPointerEnter={(e) => e.pointerType === "mouse" && pause()}
      onPointerLeave={resume}
      onPointerDown={pause}
      onPointerUp={resume}
      onPointerCancel={resume}
    >
      {Array.from({ length: slots }, (_, slot) => {
        const i = slot % N;
        const it = items[i];
        const copy = slot >= N;
        return (
        <button
          key={`${it.name}-${slot}`}
          ref={(el) => (nodes.current[slot] = el)}
          type="button"
          className={`ss-thumb${i === idx ? " on" : ""}`}
          style={{ "--tone": TONES[it.tone] }}
          onClick={() => onPick(i)}
          aria-label={`Show memory ${i + 1}`}
          aria-current={i === idx ? "true" : undefined}
          aria-hidden={copy ? "true" : undefined}
          tabIndex={copy ? -1 : undefined}
        >
          <span className="ss-thumb-in">
            {it.isVideo ? (
              <video src={`${it.src}#t=0.001`} muted playsInline preload="metadata" tabIndex={-1} />
            ) : (
              <img src={it.src} alt="" loading="lazy" decoding="async" />
            )}
            {it.isVideo && <span className="ss-thumb-v" aria-hidden="true">▶</span>}
          </span>
          <span className="ss-thumb-n">{String(i + 1).padStart(2, "0")}</span>
        </button>
        );
      })}
    </div>
  );
}

export default function SlideshowPage({ startFile, musicOn, onToggleMusic, onClose, onDuck }) {
  const items = useMemo(buildItems, []);
  const total = items.length;

  const [idx, setIdx] = useState(() => Math.max(0, items.findIndex((x) => x.name === startFile)));
  const [muted, setMuted] = useState(false); 
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [prog, setProg] = useState(0);

  const vidRef = useRef(null);
  const touchX = useRef(null);

  const item = items[idx];

  const go = useCallback(
    (d) => {
      if (total) setIdx((i) => (i + d + total) % total);
    },
    [total]
  );

  const togglePlay = useCallback(() => {
    const v = vidRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }, []);

  const toggleMute = () => {
    const v = vidRef.current;
    const next = !muted;
    setMuted(next);
    if (v) {
      v.muted = next;
      if (!next && v.paused) v.play().catch(() => {});
    }
  };

  useEffect(() => {
    setFailed(false);
    setPlaying(false);
    setProg(0);
    const v = vidRef.current;
    if (!v) return;
    v.muted = muted;
    const p = v.play();
    if (p && p.catch) {
      p.catch(() => {
        if (!v.muted) {
          v.muted = true;
          setMuted(true);
          v.play().catch(() => {});
        }
      });
    }
  }, [idx]);

  const audible = !!(item?.isVideo && playing && !muted);
  useEffect(() => {
    onDuck?.(audible);
  }, [audible]); 
  useEffect(() => () => onDuck?.(false), []); 

  // Keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Escape") onClose?.();
      else if (e.key === " " && vidRef.current && e.target === document.body) {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose, togglePlay]);

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  const shell = (children) => (
    <div className="page l2 l3 ss">
      <div className="texture" aria-hidden="true" />
      <div className="keepsake-border" aria-hidden="true" />
      <Confetti />

      <header className="masthead">
        <p className="greeting">for you, my best friend ✧</p>
        <MusicToggle on={musicOn} onToggle={onToggleMusic} />
      </header>

      <main className="l2-main">
        <div className="ss-top">
          <button className="l2-btn l2-btn-ghost ss-back" type="button" onClick={onClose}>
            ← back
          </button>
        </div>

        <section className="l2-hero">
          <img className="l2-deco l2-bow" src={asset("bow")} alt="" />
          <img className="l2-deco l2-heart" src={asset("heart")} alt="" />
          <BalloonWord letters={HAPPY} startDelay={0.2} label="Happy" />
          <p className="mem-over">✧ EVER SINCE WE BECAME FRIENDS ✧</p>
          <h1 className="mem-title">Little moments, kept forever.</h1>
        </section>

        {children}

        <footer className="l2-foot">
          <img className="l2-deco l2-cat-l" src={asset("catShades")} alt="" />
          <img className="l2-deco l2-cat-r" src={asset("cat")} alt="" />
          <img className="l2-foot-bow" src={asset("bow")} alt="" />
          <p className="l2-foot-text">A little moment. A whole lot of friendship.</p>
        </footer>
      </main>
    </div>
  );

  if (!item) {
    return shell(
      <p className="ss-empty">
        add photos &amp; videos to <code>public/phutu</code> and they'll play here ✧
      </p>
    );
  }

  const n = String(idx + 1).padStart(2, "0");
  const showVideoUi = item.isVideo && !failed;

  return shell(
    <>
      <section className="ss-stage" aria-label="Slideshow">
        <img className="l2-deco ss-deco ss-shades" src={asset("catShades")} alt="" />
        <img className="l2-deco ss-deco ss-heart l2-heart" src={asset("heart")} alt="" />
        <img className="l2-deco ss-deco ss-cat" src={asset("cat")} alt="" />
        <img className="l2-deco ss-deco ss-bow" src={asset("bow")} alt="" />
        <img className="l2-deco ss-deco ss-ribbon" src={asset("ribbon")} alt="" />

        <figure
          className="ss-card"
          style={{ "--tone": TONES[item.tone] }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className={`ss-frame${item.isVideo ? " is-video" : ""}`}
            onClick={item.isVideo ? togglePlay : undefined}
            role={item.isVideo ? "button" : undefined}
            tabIndex={item.isVideo ? 0 : undefined}
            aria-label={item.isVideo ? "Play or pause video" : undefined}
            onKeyDown={(e) => {
              if (item.isVideo && (e.key === "Enter")) togglePlay();
            }}
          >
            <span className="ss-ph" aria-hidden="true">✧</span>

            {!failed &&
              (item.isVideo ? (
                <video
                  key={item.name}
                  ref={vidRef}
                  className="ss-media"
                  src={item.src}
                  loop
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onTimeUpdate={(e) => {
                    const v = e.currentTarget;
                    if (v.duration) setProg(v.currentTime / v.duration);
                  }}
                  onError={() => setFailed(true)}
                />
              ) : (
                <img
                  key={item.name}
                  className="ss-media"
                  src={item.src}
                  alt={`Memory ${n}`}
                  decoding="async"
                  onError={() => setFailed(true)}
                />
              ))}

            {showVideoUi && !playing && (
              <span className="ss-bigplay" aria-hidden="true"><IconPlay /></span>
            )}
            {showVideoUi && (
              <span className="ss-bar" aria-hidden="true"><i style={{ width: `${prog * 100}%` }} /></span>
            )}
          </div>

          <figcaption className="ss-cap">{item.caption}</figcaption>
          <p className="ss-sub">
            {item.isVideo ? "VIDEO" : "PHOTO"} · {item.date || `MEMORY ${n}`}
          </p>

          <div className="ss-controls">
            <button className="l2-btn l2-btn-ghost ss-btn" type="button" onClick={() => go(-1)} aria-label="Previous">
              <IconPrev /><span className="ss-lbl">Previous</span>
            </button>

            <div className="ss-center">
              {showVideoUi && (
                <>
                  <button className="l2-btn l2-btn-solid ss-btn" type="button" onClick={togglePlay}>
                    {playing ? <IconPause /> : <IconPlay />}
                    <span>{playing ? "Pause" : "Play"}</span>
                  </button>
                  <button
                    className="l2-btn l2-btn-ghost ss-btn"
                    type="button"
                    onClick={toggleMute}
                    aria-pressed={muted}
                    aria-label={muted ? "Unmute" : "Mute"}
                  >
                    {muted ? <IconMute /> : <IconSound />}
                    <span className="ss-lbl">{muted ? "Unmute" : "Mute"}</span>
                  </button>
                </>
              )}
            </div>

            <button className="l2-btn l2-btn-ghost ss-btn" type="button" onClick={() => go(1)} aria-label="Next">
              <span className="ss-lbl">Next</span><IconNext />
            </button>
          </div>

          <div className="ss-meta" aria-hidden="true">
            <span>SWIPE OR USE ← →</span>
            <span>{idx + 1} / {total}</span>
            <span>{showVideoUi ? (muted ? "SOUND OFF" : "SOUND ON") : "PHOTO"}</span>
          </div>
        </figure>
      </section>

      <section className="ss-more" aria-label="All memories">
        <p className="l2-label ss-more-label">more little moments, waiting in the wings ✧</p>
        <ThumbStrip items={items} idx={idx} onPick={setIdx} />
      </section>
    </>
  );
}
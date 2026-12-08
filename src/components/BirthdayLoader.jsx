import { useEffect, useRef, useState } from "react";
import { PRELOAD } from "./shared.jsx";

const BLOW = 2400;
const EXIT = 4500;
const FADE = 700;

const CANDLES = [
  { x: 118, h: 34 },
  { x: 160, h: 40 },
  { x: 202, h: 34 },
];

function preload(urls) {
  return Promise.all(
    urls.map(
      (src) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = img.onerror = resolve;
          img.src = src;
        })
    )
  );
}

function Cake() {
  return (
    <svg
      className="cake"
      viewBox="0 0 320 290"
      role="img"
      aria-label="Birthday cake with lit candles"
    >
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor="#ffd98a"
            stopOpacity="0.85"
          />
          <stop
            offset="100%"
            stopColor="#ffd98a"
            stopOpacity="0"
          />
        </radialGradient>

        <linearGradient
          id="flameOuter"
          x1="0"
          y1="1"
          x2="0"
          y2="0"
        >
          <stop offset="0%" stopColor="#f08a5d" />
          <stop offset="100%" stopColor="#ffc46b" />
        </linearGradient>
      </defs>

      <ellipse
        cx="160"
        cy="262"
        rx="140"
        ry="14"
        fill="#b55270"
        opacity="0.14"
      />

      <ellipse
        cx="160"
        cy="254"
        rx="136"
        ry="15"
        fill="#fffcf6"
        stroke="#e5c7cb"
        strokeWidth="2"
      />

      <ellipse
        cx="160"
        cy="251"
        rx="104"
        ry="9"
        fill="none"
        stroke="#efdbde"
        strokeWidth="2"
      />

      <g className="tier tier-1">
        <rect
          x="46"
          y="176"
          width="228"
          height="76"
          rx="14"
          fill="#f3c9d2"
          stroke="#d98ba0"
          strokeWidth="2"
        />

        <path
          d="M46 190 Q46 176 60 176 H260 Q274 176 274 190 V196
             Q274 210 262 210 Q250 210 250 196 Q250 188 240 188 Q230 188 230 200 Q230 216 216 216 Q202 216 202 200 Q202 190 192 190 Q182 190 182 202 Q182 214 170 214 Q158 214 158 200 Q158 190 148 190 Q138 190 138 202 Q138 218 124 218 Q110 218 110 202 Q110 188 98 188 Q86 188 86 200 Q86 212 72 212 Q58 212 58 198 Q46 198 46 190 Z"
          fill="#fffcf6"
          stroke="#d98ba0"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        <path
          d="M82 232 c-5-6-14-2-9 5 l9 8 l9-8 c5-7-4-11-9-5z"
          fill="#b55270"
          opacity="0.8"
        />

        <path
          d="M160 236 c-5-6-14-2-9 5 l9 8 l9-8 c5-7-4-11-9-5z"
          fill="#b55270"
          opacity="0.8"
        />

        <path
          d="M238 232 c-5-6-14-2-9 5 l9 8 l9-8 c5-7-4-11-9-5z"
          fill="#b55270"
          opacity="0.8"
        />

        <circle cx="120" cy="234" r="3" fill="#fffcf6" />
        <circle cx="200" cy="234" r="3" fill="#fffcf6" />
        <circle cx="58" cy="238" r="3" fill="#fffcf6" />
        <circle cx="262" cy="238" r="3" fill="#fffcf6" />
      </g>

      <g className="tier tier-2">
        <rect
          x="84"
          y="122"
          width="152"
          height="58"
          rx="12"
          fill="#fff1f3"
          stroke="#d98ba0"
          strokeWidth="2"
        />

        <path
          d="M84 134 Q84 122 96 122 H224 Q236 122 236 134 V140
             Q236 152 226 152 Q216 152 216 142 Q216 134 207 134 Q198 134 198 144 Q198 156 187 156 Q176 156 176 144 Q176 136 167 136 Q158 136 158 146 Q158 158 146 158 Q134 158 134 146 Q134 136 125 136 Q116 136 116 146 Q116 154 105 154 Q94 154 94 144 Q84 144 84 134 Z"
          fill="#b55270"
          stroke="#a03f5e"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        <circle
          cx="104"
          cy="170"
          r="3"
          fill="#b55270"
          opacity="0.6"
        />

        <circle
          cx="140"
          cy="172"
          r="3"
          fill="#b55270"
          opacity="0.6"
        />

        <circle
          cx="180"
          cy="172"
          r="3"
          fill="#b55270"
          opacity="0.6"
        />

        <circle
          cx="216"
          cy="170"
          r="3"
          fill="#b55270"
          opacity="0.6"
        />
      </g>

      {CANDLES.map((c, i) => {
        const top = 124 - c.h;

        return (
          <g
            key={i}
            className="candle"
            style={{ "--i": i }}
          >
            <rect
              x={c.x - 6}
              y={top}
              width="12"
              height={c.h}
              rx="3"
              fill="#fffcf6"
              stroke="#d98ba0"
              strokeWidth="2"
            />

            <path
              d={`M${c.x - 6} ${top + 9} l12 -5
                 M${c.x - 6} ${top + 19} l12 -5
                 M${c.x - 6} ${top + 29} l12 -5`}
              stroke="#e8a3b5"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <line
              x1={c.x}
              y1={top}
              x2={c.x}
              y2={top - 6}
              stroke="#513e41"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <g
              transform={`translate(${c.x} ${top - 6})`}
            >
              <circle
                className="flame-glow"
                cy="-14"
                r="26"
                fill="url(#glow)"
              />

              <g className="flame">
                <path
                  d="M0 -30 C7 -20 10 -12 10 -7 A10 10 0 0 1 -10 -7 C-10 -12 -7 -20 0 -30 Z"
                  fill="url(#flameOuter)"
                />

                <path
                  d="M0 -18 C4 -13 5.5 -9 5.5 -6.5 A5.5 5.5 0 0 1 -5.5 -6.5 C-5.5 -9 -4 -13 0 -18 Z"
                  fill="#fff6d6"
                />
              </g>

              <g className="smoke">
                <path d="M0 -4 C-8 -14 8 -22 0 -32 C-6 -40 6 -46 0 -56" />
              </g>
            </g>
          </g>
        );
      })}

      <g
        className="wind"
        fill="none"
        strokeLinecap="round"
      >
        <path
          className="gust g1"
          d="M-6 70 C20 64 36 76 62 70 S96 64 112 68"
        />

        <path
          className="gust g2"
          d="M-14 90 C14 84 34 96 64 90 S100 84 116 88"
        />

        <path
          className="gust g3"
          d="M-2 110 C22 104 38 116 64 110 S92 106 108 108"
        />
      </g>
    </svg>
  );
}

export default function BirthdayLoader({
  onStartMusic,
  onReveal,
  onDone,
}) {
  const [phase, setPhase] = useState("lit");
  const [started, setStarted] = useState(false);

  const cb = useRef({ onReveal, onDone });

  cb.current = {
    onReveal,
    onDone,
  };

  const exited = useRef(false);

  const exit = () => {
    if (exited.current) return;

    exited.current = true;

    setPhase("exit");

    cb.current.onReveal?.();

    window.setTimeout(() => {
      cb.current.onDone?.();
    }, FADE);
  };

  const handleStart = async () => {
    if (started || exited.current) return;

    setStarted(true);

    // Start music directly from the user's interaction.
    try {
      await onStartMusic?.();
    } catch (error) {
      console.error("Could not start music:", error);
    }

    // The candle sequence starts ONLY after the user taps.
    const reduce =
      window.matchMedia?.(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    const blowAt = reduce ? 500 : BLOW;
    const exitAt = reduce ? 1200 : EXIT;

    window.setTimeout(() => {
      if (!exited.current) {
        setPhase("blow");
      }
    }, blowAt);

    window.setTimeout(exit, exitAt);
  };

  useEffect(() => {
    preload(PRELOAD);
  }, []);

  return (
    <div
      className="loader"
      data-phase={phase}
      role="status"
      aria-live="polite"
      onClick={handleStart}
    >
      <div className="loader-inner">
        <Cake />

        <p className="loader-text">
          <span className="t-lit">
            lighting the candles…
          </span>

          <span className="t-blow">
            make a wish ✧
          </span>
        </p>

        {!started && (
          <button
            type="button"
            className="tap-to-play"
          >
            Tap anywhere to play ✧
          </button>
        )}
      </div>
    </div>
  );
}
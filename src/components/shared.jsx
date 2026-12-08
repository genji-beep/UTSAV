import { useMemo } from "react";

export const A = "/assets/";

const L = {
  H: "h.png", A: "a.png", P: "p.png", Y: "y.png",
  B: "b.png", I: "i.png", R: "r.png", T: "t.png", D: "d.png",
};
// Decorative images (single source of truth for filenames)
export const ASSETS = {
  heart: "heart.png",
  bow: "bow.png",
  ribbon: "ribbon.png",
  cat: "cat-bouquet.png",
  catShades: "glassedCar.png",
};
export const asset = (k) => A + ASSETS[k];

// Everything the loader should warm up in the browser cache
export const PRELOAD = [...Object.values(L), ...Object.values(ASSETS)].map((f) => A + f);

export const HAPPY = [["H", 10], ["A", 4], ["P", 9], ["P", 5], ["Y", 9]];
export const BIRTHDAY = [["B", 10], ["I", 6], ["R", 10], ["T", 4], ["H", 10], ["D", 4], ["A", 10], ["Y", 5]];

export function BalloonWord({ letters, startDelay, label }) {
  return (
    <div className="balloon-row" role="img" aria-label={label}>
      {letters.map(([ch, dy], i) => (
        <img
          key={i}
          src={A + L[ch]}
          alt=""
          className="balloon"
          style={{
            "--dy": dy,
            "--pop": `${startDelay + i * 0.07}s`,
            "--float": `${3.4 + (i % 4) * 0.45}s`,
            "--fd": `${(i % 5) * -0.7}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        ch: ["✧", "✦", "•", "✧"][i % 4],
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        dur: 12 + Math.random() * 12,
        delay: -Math.random() * 20,
        sway: 10 + Math.random() * 30,
        op: 0.25 + Math.random() * 0.4,
      })),
    []
  );
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <span
          key={i}
          style={{
            left: `${b.left}%`,
            fontSize: b.size,
            opacity: b.op,
            "--sway": `${b.sway}px`,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
          }}
        >
          {b.ch}
        </span>
      ))}
    </div>
  );
}
import { asset, BalloonWord, Confetti, HAPPY, BIRTHDAY } from "./shared.jsx";
import MusicToggle from "./musicToggle.jsx";

export default function IntroPage({ onOpen, musicOn, onToggleMusic }) {
  return (
    <div className="page">
      <div className="texture" aria-hidden="true" />
      <div className="keepsake-border" aria-hidden="true" />
      <Confetti />

      {/* decorations */}
      <img className="deco cat" src={asset("cat")} alt="" />
      <img className="deco heart" src={asset("heart")} alt="" />
      <img className="deco bow" src={asset("bow")} alt="" />
      <img className="deco ribbon" src={asset("ribbon")} alt="" />
      <img className="deco bow-tl" src={asset("bow")} alt="" />
      <span className="deco spark s1">✧</span>
      <span className="deco spark s2">✧</span>
      <span className="deco spark s3">✧</span>
      <span className="deco spark s4">✧</span>
      <span className="deco dot d1" />
      <span className="deco dot d2" />
      <span className="deco dot d3" />
      <span className="deco dot d4" />

      <header className="masthead">
        <p className="greeting">for you, my best friend ✧</p>
        <MusicToggle on={musicOn} onToggle={onToggleMusic} />
      </header>

      <main className="celebration">
        <p className="overline">✧ A LITTLE SOMETHING JUST FOR YOU ✧</p>
        <BalloonWord letters={HAPPY} startDelay={0.3} label="Happy" />
        <BalloonWord letters={BIRTHDAY} startDelay={0.8} label="Birthday" />
        <p className="tagline">friendship &amp; our memories ✧</p>
        <button className="cta" type="button" onClick={onOpen}>
          <span>Open your card ✧</span>
        </button>
      </main>

      <footer className="signoff">MADE FOR MY FAVORITE FRIEND</footer>
    </div>
  );
}
export default function MusicToggle({ on, onToggle }) {
  return (
    <button className="music-toggle" type="button" aria-pressed={on} onClick={onToggle}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M5 11V3l7-1.5V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="3.6" cy="11" r="1.6" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="10.6" cy="9.5" r="1.6" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span className="music-label">music {on ? "on" : "off"}</span>
      <span className={`pill ${on ? "on" : ""}`}><i /></span>
    </button>
  );
}
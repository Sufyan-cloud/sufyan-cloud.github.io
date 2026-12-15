// Decorative hero art: a design-tool pen path that draws itself once on load.
// It's plain CSS animation (see globals.css), so it works before any JavaScript has loaded.
const PATH = "M 40 290 C 130 110, 260 70, 340 160 S 520 300, 620 210";

export function PenPath() {
  return (
    <svg viewBox="0 0 660 360" className="h-auto w-full" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ink" x1="40" y1="0" x2="620" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ec4899" />
          <stop offset="0.55" stopColor="#d8b4fe" />
          <stop offset="1" stopColor="#93c5fd" />
        </linearGradient>
        <radialGradient id="orb" cx="0.32" cy="0.28" r="0.8">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.8" />
          <stop offset="0.35" stopColor="#d8b4fe" />
          <stop offset="0.75" stopColor="#ec4899" />
          <stop offset="1" stopColor="#0d5a63" />
        </radialGradient>
        <filter id="glow" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <circle cx="130" cy="92" r="40" fill="url(#orb)" className="pop-in" style={{ animationDelay: "0.9s" }} />

      {/* pathLength={1} lets the CSS treat the whole line as one dash, whatever its real length */}
      <g fill="none" stroke="url(#ink)" strokeLinecap="round">
        <path d={PATH} pathLength={1} strokeWidth="14" opacity="0.4" filter="url(#glow)" className="draw-in" />
        <path d={PATH} pathLength={1} strokeWidth="4" className="draw-in" />
      </g>

      {/* The handle on the middle anchor, like a curve being edited in a design tool */}
      <g className="pop-in" style={{ animationDelay: "1.6s" }}>
        <line x1="260" y1="70" x2="420" y2="250" stroke="#d8b4fe" strokeWidth="1.6" />
        <circle cx="260" cy="70" r="6" fill="#d8b4fe" />
        <circle cx="420" cy="250" r="6" fill="#d8b4fe" />
        <rect x="332" y="152" width="16" height="16" fill="#ffffff" stroke="#ec4899" strokeWidth="2" />
      </g>

      <g fill="#111827" stroke="#ffffff" strokeWidth="2">
        <rect x="34" y="284" width="12" height="12" className="pop-in" style={{ animationDelay: "0.1s" }} />
        <rect x="614" y="204" width="12" height="12" className="pop-in" style={{ animationDelay: "1.9s" }} />
      </g>
    </svg>
  );
}

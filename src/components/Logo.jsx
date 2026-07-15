import { useState } from "react";

/**
 * Brand mark. /havoc.png contains the full logo (glyph + HAVOC text),
 * so it renders on its own. Falls back to an inline SVG glyph + text
 * if the file is missing.
 */
export default function Logo() {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div className="topbar__brand">
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <g stroke="var(--text)" strokeWidth="2.4" fill="none">
            <path d="M5 4 v22 M11 4 v9 l8 -9 M11 17 l8 9 M25 4 v22" />
          </g>
        </svg>
        <span>H∧VOC</span>
      </div>
    );
  }

  return (
    <div className="topbar__brand">
      <img
        className="topbar__brand-img"
        src="/havoc.png"
        alt="HAVOC"
        onError={() => setImgFailed(true)}
      />
    </div>
  );
}

import type { CSSProperties } from "react";

/*
 * Inline SVG symbols referenced as <use href="#i-..."> across every page.
 * One drawn set on a 24px grid: rounded 1.75 strokes plus a soft filled "accent" layer
 * (two-tone). The accent color and strength come from --ic-accent / --ic-accent-op on the
 * parent, so a tile can make the accent brighter without new symbols.
 */
const A: CSSProperties = {
  fill: "var(--ic-accent, currentColor)",
  fillOpacity: "var(--ic-accent-op, 0.2)" as unknown as number,
  stroke: "none",
};

export default function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      {/* House: filled body, open door */}
      <symbol id="i-home" viewBox="0 0 24 24">
        <path style={A} d="M5 9.8 12 4l7 5.8V20H5z" />
        <path d="M3 11 12 3.5l9 7.5" />
        <path d="M5 9.6V20h14V9.6" />
        <path d="M10 20v-5.2h4V20" />
      </symbol>

      {/* Paper with a folded corner */}
      <symbol id="i-doc" viewBox="0 0 24 24">
        <path style={A} d="M6.5 3H14l5 5v11.5A1.5 1.5 0 0 1 17.5 21h-11A1.5 1.5 0 0 1 5 19.5v-15A1.5 1.5 0 0 1 6.5 3z" />
        <path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z" />
        <path d="M14 3v5h5" />
        <path d="M8.5 12.5h7M8.5 16.2h4.5" />
      </symbol>

      {/* Clock: 24-hour offer */}
      <symbol id="i-clock" viewBox="0 0 24 24">
        <circle style={A} cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7.2V12l3.4 2.1" />
      </symbol>

      {/* Calendar with a checked day: close on your date */}
      <symbol id="i-calendar" viewBox="0 0 24 24">
        <path style={A} d="M6 5h12a2 2 0 0 1 2 2v3H4V7a2 2 0 0 1 2-2z" />
        <rect x="4" y="5" width="16" height="15.5" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16" />
        <path d="m9.2 15.2 2 2 3.8-3.9" />
      </symbol>

      {/* Toolbox: repairs */}
      <symbol id="i-wrench" viewBox="0 0 24 24">
        <rect style={A} x="3" y="8" width="18" height="5" rx="1.5" />
        <rect x="3" y="8" width="18" height="12" rx="2" />
        <path d="M9 8V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2" />
        <path d="M3 13h18" />
        <path d="M10.5 11.5h3v3h-3z" />
      </symbol>

      {/* Price tag: fees, price, money */}
      <symbol id="i-dollar" viewBox="0 0 24 24">
        <path style={A} d="M3 4.5A1.5 1.5 0 0 1 4.5 3h7.4l8.5 8.5a2 2 0 0 1 0 2.8l-6.1 6.1a2 2 0 0 1-2.8 0L3 11.9z" />
        <path d="M3 4.5A1.5 1.5 0 0 1 4.5 3h7.4l8.5 8.5a2 2 0 0 1 0 2.8l-6.1 6.1a2 2 0 0 1-2.8 0L3 11.9z" />
        <circle cx="8" cy="8" r="1.6" />
      </symbol>

      {/* House key: closing fast */}
      <symbol id="i-bolt" viewBox="0 0 24 24">
        <circle style={A} cx="8" cy="15.5" r="4.5" />
        <circle cx="8" cy="15.5" r="4.5" />
        <circle cx="8" cy="15.5" r="1.3" />
        <path d="M11.3 12.3 20 3.6" />
        <path d="m16.6 7 2.6 2.6M14.3 9.3l2 2" />
      </symbol>

      {/* Pen signing: paperwork handled for you */}
      <symbol id="i-handshake" viewBox="0 0 24 24">
        <path style={A} d="m15.5 3.8 4.7 4.7L9.7 19H5v-4.7z" />
        <path d="m15.5 3.8 4.7 4.7L9.7 19H5v-4.7z" />
        <path d="m13.2 6.1 4.7 4.7" />
        <path d="M4 22h9" />
      </symbol>

      {/* Map pin */}
      <symbol id="i-pin" viewBox="0 0 24 24">
        <path style={A} d="M19.5 10c0 5.5-7.5 11.5-7.5 11.5S4.5 15.5 4.5 10a7.5 7.5 0 0 1 15 0z" />
        <path d="M19.5 10c0 5.5-7.5 11.5-7.5 11.5S4.5 15.5 4.5 10a7.5 7.5 0 0 1 15 0z" />
        <circle cx="12" cy="10" r="2.6" />
      </symbol>

      {/* Shield with check */}
      <symbol id="i-shield" viewBox="0 0 24 24">
        <path style={A} d="M12 21.5s7.5-3.6 7.5-9.8V5.2L12 2.5 4.5 5.2v6.5c0 6.2 7.5 9.8 7.5 9.8z" />
        <path d="M12 21.5s7.5-3.6 7.5-9.8V5.2L12 2.5 4.5 5.2v6.5c0 6.2 7.5 9.8 7.5 9.8z" />
        <path d="m8.8 11.8 2.3 2.3 4.2-4.3" />
      </symbol>

      {/* Lock */}
      <symbol id="i-lock" viewBox="0 0 24 24">
        <rect style={A} x="4" y="10.5" width="16" height="10.5" rx="2" />
        <rect x="4" y="10.5" width="16" height="10.5" rx="2" />
        <path d="M7.5 10.5V7.3a4.5 4.5 0 0 1 9 0v3.2" />
        <path d="M12 14.6v2.4" />
      </symbol>

      {/* Magnifier */}
      <symbol id="i-search" viewBox="0 0 24 24">
        <circle style={A} cx="10.5" cy="10.5" r="6.5" />
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.4 15.4 5.1 5.1" />
      </symbol>

      {/* Envelope */}
      <symbol id="i-mail" viewBox="0 0 24 24">
        <rect style={A} x="3" y="5" width="18" height="14" rx="2" />
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
      </symbol>

      {/* Speech bubble */}
      <symbol id="i-chat" viewBox="0 0 24 24">
        <path style={A} d="M20.5 11.6a8.2 8.2 0 0 1-12 7.3L3.5 20.5l1.6-4.8a8.2 8.2 0 1 1 15.4-4.1z" />
        <path d="M20.5 11.6a8.2 8.2 0 0 1-12 7.3L3.5 20.5l1.6-4.8a8.2 8.2 0 1 1 15.4-4.1z" />
        <path d="M8.3 11.7h.01M12 11.7h.01M15.7 11.7h.01" />
      </symbol>

      {/* Phone handset */}
      <symbol id="i-phone" viewBox="0 0 24 24">
        <path d="M21.5 16.6v2.9a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.5-3 19.3 19.3 0 0 1-6-6 19.6 19.6 0 0 1-3-8.6A2 2 0 0 1 3.8 1.7h2.9a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L7.7 9.4a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.8 2.2z" />
      </symbol>

      {/* Plain UI glyphs */}
      <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" /></symbol>
      <symbol id="i-left" viewBox="0 0 24 24"><path d="m14.5 18-6-6 6-6" /></symbol>
      <symbol id="i-right" viewBox="0 0 24 24"><path d="m9.5 18 6-6-6-6" /></symbol>
      <symbol id="i-check" viewBox="0 0 24 24"><path d="M19.5 6.5 9.2 16.8 4.5 12" /></symbol>
      <symbol id="i-x" viewBox="0 0 24 24"><path d="M17.5 6.5l-11 11M6.5 6.5l11 11" /></symbol>
      <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5.5v13M5.5 12h13" /></symbol>
      <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10" /></symbol>
      <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" /></symbol>
      <symbol id="i-play" viewBox="0 0 24 24"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z" /></symbol>
      <symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3 10.5 13.5" /><path d="M21 3l-6.5 18-4-7.5L3 9.5z" /></symbol>
    </svg>
  );
}

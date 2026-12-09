import React from 'react';
import './PaintingBackdrop.css';

/*
 * Global SVG Tritone Filters
 * Maps luminance directly onto the Golden Ratio 3-color palette:
 *   Dark mode:  #111C17 (Forest) -> #687352 (Olive) -> #C2B280 (Brass)
 *   Light mode: #4E573D (Deep Olive) -> #C2B280 (Brass) -> #EAE4D3 (Stone)
 */
export function PaintingFilters() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
      <defs>
        <filter id="tritone-forest-brass" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.067 0.42 0.86" />
            <feFuncG type="table" tableValues="0.110 0.48 0.79" />
            <feFuncB type="table" tableValues="0.090 0.34 0.58" />
          </feComponentTransfer>
        </filter>

        <filter id="tritone-stone-olive" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.22 0.62 0.918" />
            <feFuncG type="table" tableValues="0.26 0.58 0.894" />
            <feFuncB type="table" tableValues="0.18 0.42 0.827" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}

export default function PaintingBackdrop({
  src,
  credit,
  tone = 'dark',
  opacity = 0.28,
  position = 'center center'
}) {
  return (
    <div
      className={`painting-backdrop painting-backdrop--${tone}`}
      style={{ '--painting-opacity': opacity }}
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className="painting-backdrop__img"
        style={{ objectPosition: position }}
      />
      <div className="painting-backdrop__scrim" />
      {credit && (
        <span className="painting-backdrop__credit mono-label">{credit}</span>
      )}
    </div>
  );
}

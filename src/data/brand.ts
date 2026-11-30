// The TryBrix mark ("Block B"): a B built from three blocks, on a deep rounded square. Chosen by Ani, 30 Nov 2026.
// One 64 x 64 drawing used everywhere: header logo, hero animation, favicon (public/favicon.svg) and
// scripts/brand.html (logo.png, og-image.png). Concepts: C:\Ani\TryBrix\docs\brand\logo-concepts.png
export const MARK = {
  bg: '#16123f',
  parts: [
    { d: 'M17.5 12h7a3.5 3.5 0 0 1 3.5 3.5v33a3.5 3.5 0 0 1-3.5 3.5h-7a3.5 3.5 0 0 1-3.5-3.5v-33a3.5 3.5 0 0 1 3.5-3.5z', fill: '#ffffff', particle: '#8b85ff' },
    { d: 'M31 12h7.5a9.5 9.5 0 0 1 0 19H31z', fill: '#ff6b4a', particle: '#ff6b4a' },
    { d: 'M31 34h9.5a9 9 0 0 1 0 18H31z', fill: '#2dd4bf', particle: '#2dd4bf' },
  ],
};

/** The full mark as SVG markup (deep square + blocks). */
export const markSvg = (title = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"${title ? ` role="img" aria-label="${title}"` : ' aria-hidden="true"'}>` +
  `<rect width="64" height="64" rx="16" fill="${MARK.bg}"/>` +
  MARK.parts.map((p) => `<path d="${p.d}" fill="${p.fill}"/>`).join('') +
  `</svg>`;

/* =============================================================================
   Small drawn pieces: the maple leaf, the wax seal, the KD monogram, the leaf
   wreath around Ganesha, butterflies, the gold divider and the card icons.
   These SVG pieces are original drawings (the pictures in assets/ are separate, see README.md).
   ========================================================================== */

'use strict'

const Art = {
  // Shared symbols and gradients (inserted once into the page's hidden <defs>)
  defs() {
    return `
      <symbol id="maple" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1 14 6 18 4.4 17 9.6 22 9 19 13 21 16.2 15.6 15.6 16.2 19.2 12.8 18.2 12.8 23 11.2 23 11.2 18.2 7.8 19.2 8.4 15.6 3 16.2 5 13 2 9 7 9.6 6 4.4 10 6Z"/><path fill="none" stroke="rgba(120,40,10,.45)" stroke-width=".6" d="M12 6V22M12 14 8 11M12 14 16 11M12 10 10 7M12 10 14 7"/></symbol>
      <linearGradient id="goldg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#f2c45a"/><stop offset="1" stop-color="#c98f2a"/></linearGradient>
      <radialGradient id="sealg" cx=".35" cy=".28" r=".95"><stop offset="0" stop-color="#f9cdb0"/><stop offset=".55" stop-color="#e99f78"/><stop offset="1" stop-color="#c47550"/></radialGradient>
      <filter id="sealsh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2.6" stdDeviation="2.6" flood-color="#8a4a30" flood-opacity=".5"/></filter>`
  },

  // a scalloped blob, like poured wax
  sealPath(cx, cy, r, n = 22) {
    let d = ''
    const steps = n * 4
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2
      const rr = r * (1 + 0.045 * Math.sin(a * n) + 0.022 * Math.sin(a * 7 + 1))
      d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`
    }
    return `${d}Z`
  },

  seal() {
    return `<svg class="seal" viewBox="0 0 120 120" aria-hidden="true">
      <path d="${Art.sealPath(60, 60, 50)}" fill="url(#sealg)" filter="url(#sealsh)"/>
      <circle cx="60" cy="60" r="39" fill="none" stroke="#fde3cf" stroke-opacity=".65" stroke-width="1.6"/>
      <circle cx="60" cy="60" r="36" fill="none" stroke="#b9653f" stroke-opacity=".3" stroke-width="1"/>
      <use href="#maple" x="22" y="64" width="16" height="16" transform="rotate(-24 30 72)" style="color:#d98a5e"/>
      <use href="#maple" x="82" y="30" width="14" height="14" transform="rotate(30 89 37)" style="color:#d98a5e"/>
      <text x="60" y="76" text-anchor="middle" font-family="Great Vibes, cursive" font-size="48" fill="#b0623c" stroke="#fde3cf" stroke-width="1.1" paint-order="stroke">KD</text>
      <path class="seal__glint" d="M26 44 C34 28 52 20 70 22" fill="none" stroke="#fff4e6" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
    </svg>`
  },

  // K and D with a little maple spray, the reel's monogram idea
  monogram(cls = '') {
    return `<svg class="mono__svg ${cls}" viewBox="0 0 120 92" aria-hidden="true">
      <use href="#maple" x="8" y="46" width="22" height="22" transform="rotate(-35 19 57)" style="color:#c4452b"/>
      <use href="#maple" x="90" y="10" width="20" height="20" transform="rotate(28 100 20)" style="color:#e0702a"/>
      <use href="#maple" x="84" y="56" width="22" height="22" transform="rotate(40 95 67)" style="color:#d6401f"/>
      <use href="#maple" x="20" y="8" width="14" height="14" transform="rotate(-20 27 15)" style="color:#f2a33a"/>
      <text x="42" y="64" text-anchor="middle" font-family="Great Vibes, cursive" font-size="58" fill="#7c4a2a">K</text>
      <text x="74" y="70" text-anchor="middle" font-family="Great Vibes, cursive" font-size="58" fill="#5e3a22">D</text>
    </svg>`
  },

  // The leaf wreath: leaves appear one after another in time with the gold arc that runs round it
  wreath(t0 = 1, span = 3) {
    const n = 30
    const cols = ['#e8692b', '#d6401f', '#f2a33a', '#b8321c', '#e0702a']
    let leaves = ''
    for (let i = 0; i < n; i++) {
      const f = i / n
      const a = f * Math.PI * 2 - Math.PI / 2 // start at the top
      const r = 74 + (i % 2 ? 5 : -5)
      const x = 100 + Math.cos(a) * r
      const y = 100 + Math.sin(a) * r
      const rot = (a * 180) / Math.PI + 90 + (i % 2 ? 28 : -28) + rand(-10, 10)
      const s = 18 + (i % 3) * 2
      leaves += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)})"><use href="#maple" x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" style="color:${cols[i % cols.length]};--ld:${(t0 + f * span + 0.1).toFixed(2)}s"/></g>`
    }
    let berries = ''
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + 0.2
      berries += `<circle cx="${(100 + Math.cos(a) * 74).toFixed(1)}" cy="${(100 + Math.sin(a) * 74).toFixed(1)}" r="1.5" fill="#c4452b" style="--ld:${(t0 + 0.4 + (i / 18) * span).toFixed(2)}s"/>`
    }
    return `<svg class="wr" viewBox="0 0 200 200" aria-hidden="true">
      <circle class="wr__twig" cx="100" cy="100" r="74" pathLength="1"/>
      ${berries}${leaves}
      <circle class="wr__arc wr__arc--soft" cx="100" cy="100" r="76" pathLength="1" style="--a0:${t0}s;--a1:${span}s"/>
      <circle class="wr__arc" cx="100" cy="100" r="76" pathLength="1" style="--a0:${t0}s;--a1:${span}s"/>
    </svg>`
  },

  // Ganesha's strokes draw one after another
  ganesha(cls = 'ganesha') {
    return `<svg class="${cls}" viewBox="0 0 100 110" aria-hidden="true">
      <ellipse class="ganesha__modak" cx="22" cy="95" rx="11" ry="7.5"/><ellipse class="ganesha__modak" cx="78" cy="95" rx="11" ry="7.5"/>
      ${GANESHA_PATHS.map((d, k) => `<path pathLength="1" style="--k:${k}" d="${d}"/>`).join('')}
    </svg>`
  },

  // gold divider with a small lotus (or a heart) in the middle
  orn(cls = '', heart = false) {
    const mid = heart
      ? 'M100 16 C92 10 92 4 97 4 C99 4 100 6 100 6 C100 6 101 4 103 4 C108 4 108 10 100 16Z'
      : 'M100 3 C96 8 96 12 100 17 C104 12 104 8 100 3Z M100 17 C92 16 86 13 84 10 C90 11 96 12 100 17Z M100 17 C108 16 114 13 116 10 C110 11 104 12 100 17Z'
    return `<svg class="orn ${cls}" viewBox="0 0 200 20" aria-hidden="true"><path class="orn__l" d="M6 10H82M118 10H194"/><path class="orn__m" d="${mid}"/></svg>`
  },

  butterfly(style) {
    return `<span class="bf" style="${style}"><svg viewBox="0 0 40 30" aria-hidden="true">
      <g class="bf__w bf__w--l"><path d="M20 15 C12 2 2 3 3 11 C4 18 12 20 20 15Z M20 16 C12 18 6 26 11 27 C16 28 20 22 20 16Z"/></g>
      <g class="bf__w bf__w--r"><path d="M20 15 C28 2 38 3 37 11 C36 18 28 20 20 15Z M20 16 C28 18 34 26 29 27 C24 28 20 22 20 16Z"/></g>
      <path class="bf__b" d="M20 8 V23"/></svg></span>`
  },

  // card icons, drawn in the ink colour
  icon(kind) {
    const paths = {
      calendar: '<rect x="4" y="6" width="24" height="22" rx="2.5"/><path d="M4 13H28M10 3V9M22 3V9M10 18H13M15 18H18M20 18H23M10 23H13M15 23H18"/>',
      clock: '<circle cx="16" cy="16" r="12"/><path d="M16 8V16L22 19"/>',
      pin: '<path class="fill" d="M16 29C16 29 6 19 6 12.5A10 10 0 0 1 26 12.5C26 19 16 29 16 29Z"/><circle cx="16" cy="12.5" r="3.4" class="hole"/>',
    }
    return `<svg class="ico" viewBox="0 0 32 32" aria-hidden="true">${paths[kind]}</svg>`
  },
}

/* =============================================================================
   Mehroon Lifafa: a maroon velvet envelope. Its gold wax seal cracks, golden light
   spills out and an ivory gold-foil card rises up with the names.
   Drawn in a 360 x 640 box (see .op-box in film-kit/kit.css); timings are in opener.css.
   ========================================================================== */

'use strict'

const FilmOpener = (() => {
  const sparkles = Array.from({ length: 16 }, (_, i) => {
    const x = (i * 53 + 11) % 96
    const y = (i * 37 + 7) % 92
    return `<i class="sp" style="left:${x + 2}%;top:${y + 3}%;--d:${(i % 7) * 0.55}s;--s:${0.6 + (i % 4) * 0.25}"></i>`
  }).join('')

  const seal = `<svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="m-gold" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fbe9ae"/><stop offset=".45" stop-color="#d6a23a"/><stop offset="1" stop-color="#8a5a18"/></radialGradient>
        <radialGradient id="m-gold2" cx="60%" cy="70%" r="80%"><stop offset="0" stop-color="#fbe9ae"/><stop offset=".5" stop-color="#cf9a32"/><stop offset="1" stop-color="#a06c1e"/></radialGradient>
      </defs>
      <path d="M50 3 C62 2 72 7 81 14 C91 21 97 32 97 45 C98 59 93 71 84 81 C75 91 63 97 50 97 C37 98 25 93 16 83 C7 73 2 60 3 47 C4 33 10 21 20 13 C30 6 40 3 50 3Z" fill="url(#m-gold)"/>
      <circle cx="50" cy="50" r="35" fill="none" stroke="#7a4c10" stroke-opacity=".55" stroke-width="2"/>
      <circle cx="50" cy="50" r="31" fill="url(#m-gold2)"/>
      <circle cx="50" cy="50" r="31" fill="none" stroke="#fff3c4" stroke-opacity=".5" stroke-width="1"/>
      <text x="50" y="59" text-anchor="middle" font-family="Cinzel, serif" font-weight="600" font-size="27" fill="#fff0b8" fill-opacity=".8" transform="translate(.8 .8)">K D</text>
      <text x="50" y="59" text-anchor="middle" font-family="Cinzel, serif" font-weight="600" font-size="27" fill="#6a400c">K D</text>
      <path d="M30 33 Q50 24 70 33" fill="none" stroke="#fff6cf" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
    </svg>`

  const pocket = `<svg viewBox="0 0 300 204" preserveAspectRatio="none" class="fill" aria-hidden="true">
      <defs>
        <linearGradient id="m-velL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a2b3a"/><stop offset="1" stop-color="#4a1520"/></linearGradient>
        <linearGradient id="m-velR" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d2434"/><stop offset="1" stop-color="#3f101a"/></linearGradient>
        <linearGradient id="m-velB" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#58192a"/><stop offset="1" stop-color="#76293a"/></linearGradient>
        <filter id="m-noise" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 .8  0 0 0 0 .8  0 0 0 .55 0"/></filter>
        <clipPath id="m-pk"><path d="M0 0 L150 102 L300 0 L300 204 L0 204Z"/></clipPath>
      </defs>
      <g clip-path="url(#m-pk)">
        <path d="M0 0 L150 102 L0 204Z" fill="url(#m-velL)"/>
        <path d="M300 0 L150 102 L300 204Z" fill="url(#m-velR)"/>
        <path d="M0 204 L150 102 L300 204Z" fill="url(#m-velB)"/>
        <rect width="300" height="204" filter="url(#m-noise)" opacity=".16"/>
        <path d="M0 204 L150 102 M300 204 L150 102" stroke="#2a050f" stroke-opacity=".5" stroke-width="1.4" fill="none"/>
        <path d="M0 0 L150 102 L300 0" stroke="#e6c06a" stroke-width="1.6" fill="none"/>
        <path d="M0 8 L150 110 L300 8" stroke="#e6c06a" stroke-opacity=".55" stroke-width=".8" stroke-dasharray="3 3" fill="none"/>
      </g>
      <rect x="1.5" y="1.5" width="297" height="201" fill="none" stroke="#e6c06a" stroke-opacity=".7" stroke-width="1"/>
    </svg>`

  const flapOut = `<svg viewBox="0 0 300 102" preserveAspectRatio="none" class="fill" aria-hidden="true">
      <defs><linearGradient id="m-flap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#84303f"/><stop offset="1" stop-color="#521a26"/></linearGradient></defs>
      <path d="M0 0 L300 0 L150 102Z" fill="url(#m-flap)"/>
      <rect width="300" height="102" filter="url(#m-noise)" opacity=".16" clip-path="polygon(0 0,100% 0,50% 100%)"/>
      <path d="M8 4 L150 96 L292 4" stroke="#e6c06a" stroke-opacity=".6" stroke-width=".9" stroke-dasharray="3 3" fill="none"/>
      <path d="M0 0 L150 102 L300 0" stroke="#e6c06a" stroke-width="1.6" fill="none"/>
    </svg>`

  const flapIn = `<svg viewBox="0 0 300 102" preserveAspectRatio="none" class="fill" aria-hidden="true">
      <defs>
        <linearGradient id="m-lin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0713"/><stop offset="1" stop-color="#6a1228"/></linearGradient>
        <pattern id="m-lat" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H14M0 0V14" stroke="#e6c06a" stroke-opacity=".22" stroke-width=".7"/></pattern>
      </defs>
      <path d="M0 0 L300 0 L150 102Z" fill="url(#m-lin)"/><path d="M0 0 L300 0 L150 102Z" fill="url(#m-lat)"/>
      <path d="M0 0 L150 102 L300 0" stroke="#e6c06a" stroke-width="1.6" fill="none"/>
    </svg>`

  const cardArt = `<svg viewBox="0 0 300 500" class="fill" aria-hidden="true">
      <defs>
        <linearGradient id="m-foil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc93"/><stop offset=".35" stop-color="#c8923a"/><stop offset=".6" stop-color="#f1d58a"/><stop offset="1" stop-color="#a97524"/></linearGradient>
        <linearGradient id="m-paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f1ea"/><stop offset="1" stop-color="#e6e2d6"/></linearGradient>
        <filter id="m-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="9"/><feColorMatrix type="matrix" values="0 0 0 0 .55  0 0 0 0 .4  0 0 0 0 .2  0 0 0 .35 0"/></filter>
      </defs>
      <rect width="300" height="500" rx="6" fill="url(#m-paper)"/>
      <rect width="300" height="500" rx="6" filter="url(#m-grain)" opacity=".28"/>
      <rect x="9" y="9" width="282" height="482" rx="3" fill="none" stroke="url(#m-foil)" stroke-width="2.4"/>
      <rect x="16" y="16" width="268" height="468" rx="2" fill="none" stroke="url(#m-foil)" stroke-width=".9"/>
      ${[
        [24, 24, 1, 1],
        [276, 24, -1, 1],
        [24, 476, 1, -1],
        [276, 476, -1, -1],
      ]
        .map(([x, y, sx, sy]) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" fill="none" stroke="url(#m-foil)" stroke-width="1.4" stroke-linecap="round"><path d="M0 0 C16 0 22 6 22 22 M0 0 C0 16 6 22 22 22"/><circle cx="7" cy="7" r="2.4" fill="url(#m-foil)"/></g>`)
        .join('')}
      <g transform="translate(150 412)" fill="none" stroke="url(#m-foil)" stroke-linecap="round">
        <circle r="46" stroke-width="1.2"/><circle r="38" stroke-width=".8" stroke-dasharray="2 4"/>
        ${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M0 -12 C7 -22 7 -32 0 -42 C-7 -32 -7 -22 0 -12Z" stroke-width="1.1"/>`).join('')}
        <circle r="9" fill="url(#m-foil)" stroke="none"/>
      </g>
      <path d="M96 352 H204" stroke="url(#m-foil)" stroke-width="1"/><path d="M150 346 l5 6 -5 6 -5 -6z" fill="url(#m-foil)"/>
    </svg>`

  const html = `
    <div class="mb-bg"></div>
    <div class="mb-sparks" aria-hidden="true">${sparkles}</div>
    <div class="mb-glow"></div>
    <div class="mb-beam"></div>
    <div class="mb-env mb-back"></div>
    <div class="mb-card"><div class="mb-card__art">${cardArt}</div><div class="mb-card__sheen"></div></div>
    <div class="mb-env mb-front">${pocket}</div>
    <div class="mb-env mb-flap"><div class="mb-face mb-out">${flapOut}</div><div class="mb-face mb-in">${flapIn}</div></div>
    <div class="mb-seal"><div class="mb-seal__h mb-seal__l">${seal}</div><div class="mb-seal__h mb-seal__r">${seal}</div></div>`

  return { html, ms: 7940 }
})()

FilmKit.start({ opener: FilmOpener, families: 'plain', lights: null, note: null, shower: null, layout: 'scroll', celTitle: 'Functions' })

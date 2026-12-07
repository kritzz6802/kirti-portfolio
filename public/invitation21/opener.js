/* =============================================================================
   Hans Mahal: a chocolate envelope embossed with copper roses breaks its blush wax
   seal, golden light bursts out, and a hand-painted lake palace with two swans appears.
   Drawn in a 360 x 640 box (see .op-box in film-kit/kit.css); timings are in opener.css.
   ========================================================================== */

'use strict'

const FilmOpener = (() => {
  const swan = (cls) => `<svg class="hm-swansvg ${cls}" viewBox="0 0 76 60" aria-hidden="true">
      <defs><linearGradient id="hm-sw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f6ece6"/><stop offset="1" stop-color="#d9c3bd"/></linearGradient></defs>
      <path d="M6 42 C0 38 -2 32 3 28 C7 32 10 34 13 35 C20 31 32 31 42 33 C48 34 52 32 54 29 C54 40 44 50 26 50 C14 50 8 47 6 42Z" fill="url(#hm-sw)" stroke="#d4bfb8" stroke-width=".7"/>
      <path d="M14 38 C22 28 36 30 44 38" fill="none" stroke="#e5d3cd" stroke-width="1.2"/><path d="M18 42 C26 34 36 35 42 41" fill="none" stroke="#e5d3cd" stroke-width="1"/>
      <path d="M50 33 C60 31 62 20 57 13 C54 8 58 4 63 6" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
      <path d="M50 33 C60 31 62 20 57 13 C54 8 58 4 63 6" fill="none" stroke="#e9d9d3" stroke-width="1" stroke-linecap="round" opacity=".7" transform="translate(2.4 0)"/>
      <ellipse cx="63" cy="6.5" rx="4.6" ry="3.4" fill="#fff"/><path d="M67 5.4 L74 7.6 L67 9.4Z" fill="#f08a2a"/><circle cx="64" cy="5.6" r=".9" fill="#2a1a14"/><path d="M60 7.4 q3 1.2 5 0" stroke="#2a1a14" stroke-width=".6" fill="none"/>
    </svg>`

  const lotus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="22" ry="6" fill="#2f6b52" opacity=".9"/>${[-48, -24, 0, 24, 48]
    .map((a) => `<path transform="rotate(${a})" d="M0 4 C-9 -6 -6 -20 0 -28 C6 -20 9 -6 0 4Z" fill="#ffc6d6" stroke="#e58aa9" stroke-width=".6"/>`)
    .join('')}<ellipse cx="0" cy="2" rx="4" ry="2" fill="#f1c24a"/></g>`

  const stars = Array.from({ length: 16 }, (_, i) => `<circle class="hm-star" cx="${(i * 67 + 20) % 350 + 5}" cy="${(i * 29 + 12) % 150 + 8}" r="${0.7 + (i % 3) * 0.4}" fill="#fff4d6" style="--d:${(i % 6) * 0.5}s"/>`).join('')

  const windows = (xs, y, w, h) => xs.map((x) => `<path d="M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z" fill="#ffd27a"/><path d="M${x + w / 2} ${y + 2}V${y + h}" stroke="#a8603a" stroke-width=".5"/>`).join('')

  const palace = `<g id="hm-palace">
      <rect x="116" y="392" width="128" height="10" fill="#c9927a"/>${[0, 1, 2, 3].map((i) => `<rect x="${116 + i * 4}" y="${392 + i * 2.4}" width="${128 - i * 8}" height="2.2" fill="#f1cdb8" opacity=".7"/>`).join('')}
      <rect x="58" y="318" width="26" height="84" fill="#efc8b1"/><rect x="276" y="318" width="26" height="84" fill="#dca88d"/>
      <path d="M56 320 Q71 292 86 320Z" fill="#e6b450"/><path d="M274 320 Q289 292 304 320Z" fill="#d9a63d"/><path d="M71 298V290M289 298V290" stroke="#e6b450" stroke-width="1.6"/><circle cx="71" cy="288.5" r="1.8" fill="#f6d27a"/><circle cx="289" cy="288.5" r="1.8" fill="#f6d27a"/>
      <rect x="84" y="346" width="46" height="56" fill="#f4d3bd"/><rect x="230" y="346" width="46" height="56" fill="#e3b299"/>
      ${[92, 106, 120].map((x) => `<rect x="${x}" y="330" width="2.4" height="16" fill="#fbdcc7"/>`).join('')}<path d="M88 332 Q107 310 126 332Z" fill="#e6b450"/><path d="M107 316V309" stroke="#e6b450" stroke-width="1.4"/>
      ${[238, 252, 266].map((x) => `<rect x="${x}" y="330" width="2.4" height="16" fill="#efc7b0"/>`).join('')}<path d="M234 332 Q253 310 272 332Z" fill="#d9a63d"/><path d="M253 316V309" stroke="#d9a63d" stroke-width="1.4"/>
      <rect x="128" y="318" width="104" height="84" fill="#fbe6d4"/><rect x="196" y="318" width="36" height="84" fill="#efc8b1" opacity=".55"/>
      <rect x="156" y="292" width="48" height="30" fill="#fdeee0"/><rect x="190" y="292" width="14" height="30" fill="#efc8b1" opacity=".5"/>
      <path d="M154 294 C154 278 166 270 180 258 C194 270 206 278 206 294Z" fill="#e8b84c"/><path d="M180 258 C176 270 168 278 166 294 M180 258 C184 270 192 278 194 294" stroke="#f9e08e" stroke-width=".9" fill="none" opacity=".8"/>
      <path d="M180 258V247" stroke="#e8b84c" stroke-width="1.6"/><circle cx="180" cy="245.5" r="2.2" fill="#f9e08e"/>
      ${windows([164, 176, 188], 298, 8, 16)}
      <path d="M126 320H234" stroke="#d89f85" stroke-width="2"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${128 + i * 8} 318v-5l4 -4l4 4v5z" fill="#fbe6d4"/>`).join('')}
      ${windows([138, 152, 166, 180, 194, 208, 222], 340, 8, 22)}${windows([140, 154, 168, 182, 196, 210], 372, 8, 20).replace(/fill="#ffe08e"/g, 'fill="#ffc15a"')}
      ${windows([92, 106, 120, 240, 254, 268], 360, 8, 22)}${windows([64, 74, 284, 294], 336, 6, 16)}
      <rect x="170" y="378" width="20" height="24" rx="10" fill="#3a1a12"/><rect x="172" y="381" width="16" height="21" rx="8" fill="#ffe08e"/>
    </g>`

  const defs = `<defs>
      <linearGradient id="hm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4ecd9"/><stop offset=".26" stop-color="#f3e8d0"/><stop offset=".45" stop-color="#efe1c4"/><stop offset=".58" stop-color="#ead8b4"/><stop offset=".66" stop-color="#e4cfa4"/></linearGradient>
      <linearGradient id="hm-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6d7b6"/><stop offset=".3" stop-color="#d6c6a2"/><stop offset="1" stop-color="#b3a37f"/></linearGradient>
      <radialGradient id="hm-sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fffbe8" stop-opacity=".8"/><stop offset=".4" stop-color="#fff0c8" stop-opacity=".35"/><stop offset="1" stop-color="#fff0c8" stop-opacity="0"/></radialGradient>
      <filter id="hm-blur"><feGaussianBlur stdDeviation="2.2"/></filter><filter id="hm-blur2"><feGaussianBlur stdDeviation="5"/></filter>
      <linearGradient id="hm-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="hm-rmask"><rect x="0" y="400" width="360" height="240" fill="url(#hm-fade)"/></mask>
      ${palace}
    </defs>`

  const scene = `<svg class="fill hm-scenesvg" viewBox="0 0 360 640" aria-hidden="true">${defs}
      <rect width="360" height="400" fill="url(#hm-sky)"/>
      <circle cx="180" cy="380" r="120" fill="url(#hm-sun)"/><circle cx="180" cy="378" r="26" fill="#fff8de" opacity=".9"/>
      <g class="hm-cloud hm-c1"><ellipse cx="80" cy="238" rx="74" ry="8" fill="#ffffff" opacity=".75" filter="url(#hm-blur2)"/><ellipse cx="108" cy="231" rx="46" ry="6" fill="#ffffff" opacity=".7" filter="url(#hm-blur2)"/></g>
      <g class="hm-cloud hm-c2"><ellipse cx="290" cy="290" rx="64" ry="7" fill="#ffffff" opacity=".7" filter="url(#hm-blur2)"/></g>
      <path d="M0 402V384Q30 370 62 382T124 380T200 386T282 376T360 384V402Z" fill="#c9bda4" opacity=".8"/>
      <use href="#hm-palace"/>
      <rect y="400" width="360" height="240" fill="url(#hm-water)"/>
      <g mask="url(#hm-rmask)"><g transform="translate(0 800) scale(1 -1)" opacity=".55" filter="url(#hm-blur)"><use href="#hm-palace"/></g></g>
      <ellipse cx="180" cy="404" rx="120" ry="3" fill="#ffe6b0" opacity=".5"/>
      ${[
        [412, 90, 150],
        [424, 70, 110],
        [440, 120, 200],
        [458, 60, 90],
        [478, 150, 240],
        [502, 40, 120],
        [530, 190, 300],
        [560, 70, 160],
        [596, 100, 250],
      ]
        .map(([y, a, b], i) => `<path class="hm-rip" style="--d:${i * 0.4}s" d="M${a} ${y}h${b - a}" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/>`)
        .join('')}
      ${lotus(46, 566, 1.05)}${lotus(318, 548, 0.9)}${lotus(286, 612, 1.2)}${lotus(92, 618, 0.8)}
    </svg>`

  const rosep = `<g id="hm-r" fill="none" stroke-linecap="round"><g stroke="#1a0905" stroke-opacity=".5" transform="translate(.9 1.1)"><circle cx="0" cy="0" r="3"/><path d="M-3 0a3 3 0 1 1 6 0a5.4 5.4 0 1 1 -10.8 0a7.8 7.8 0 1 1 15.6 0"/><path d="M0 -11C4 -15 4 -19 0 -21M0 11C-4 15 -4 19 0 21M-11 0C-15 -4 -19 -4 -21 0M11 0C15 4 19 4 21 0"/></g><g stroke="#d9985a" stroke-width="1.1"><circle cx="0" cy="0" r="3"/><path d="M-3 0a3 3 0 1 1 6 0a5.4 5.4 0 1 1 -10.8 0a7.8 7.8 0 1 1 15.6 0"/><path d="M0 -11C4 -15 4 -19 0 -21M0 11C-4 15 -4 19 0 21M-11 0C-15 -4 -19 -4 -21 0M11 0C15 4 19 4 21 0"/></g></g>`

  const pocket = `<svg viewBox="0 0 300 204" preserveAspectRatio="none" class="fill" aria-hidden="true">
      <defs>${rosep}
        <pattern id="hm-pat" width="46" height="46" patternUnits="userSpaceOnUse"><use href="#hm-r" x="23" y="23"/><use href="#hm-r" x="0" y="0"/><use href="#hm-r" x="46" y="0"/><use href="#hm-r" x="0" y="46"/><use href="#hm-r" x="46" y="46"/></pattern>
        <linearGradient id="hm-velL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#63321f"/><stop offset="1" stop-color="#3a1a10"/></linearGradient>
        <linearGradient id="hm-velR" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#552a1b"/><stop offset="1" stop-color="#2f150d"/></linearGradient>
        <linearGradient id="hm-velB" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#46210f"/><stop offset="1" stop-color="#6b3824"/></linearGradient>
        <clipPath id="hm-pk"><path d="M0 0 L150 102 L300 0 L300 204 L0 204Z"/></clipPath>
      </defs>
      <g clip-path="url(#hm-pk)">
        <path d="M0 0 L150 102 L0 204Z" fill="url(#hm-velL)"/><path d="M300 0 L150 102 L300 204Z" fill="url(#hm-velR)"/><path d="M0 204 L150 102 L300 204Z" fill="url(#hm-velB)"/>
        <rect width="300" height="204" fill="url(#hm-pat)" opacity=".85"/>
        <path d="M0 204 L150 102 M300 204 L150 102" stroke="#170804" stroke-opacity=".55" stroke-width="1.4" fill="none"/>
        <path d="M0 0 L150 102 L300 0" stroke="#d9985a" stroke-width="1.6" fill="none"/>
      </g>
      <rect x="1.5" y="1.5" width="297" height="201" fill="none" stroke="#d9985a" stroke-opacity=".7" stroke-width="1"/>
    </svg>`

  const flapOut = `<svg viewBox="0 0 300 102" preserveAspectRatio="none" class="fill" aria-hidden="true">
      <defs><linearGradient id="hm-flap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#744027"/><stop offset="1" stop-color="#4a2316"/></linearGradient>
      <pattern id="hm-pat2" width="46" height="46" patternUnits="userSpaceOnUse"><use href="#hm-r" x="23" y="23"/><use href="#hm-r" x="0" y="0"/><use href="#hm-r" x="46" y="0"/><use href="#hm-r" x="0" y="46"/><use href="#hm-r" x="46" y="46"/></pattern>
      <clipPath id="hm-fp"><path d="M0 0 L300 0 L150 102Z"/></clipPath></defs>
      <path d="M0 0 L300 0 L150 102Z" fill="url(#hm-flap)"/><g clip-path="url(#hm-fp)"><rect width="300" height="102" fill="url(#hm-pat2)" opacity=".85"/></g>
      <path d="M0 0 L150 102 L300 0" stroke="#d9985a" stroke-width="1.6" fill="none"/>
    </svg>`

  const flapIn = `<svg viewBox="0 0 300 102" preserveAspectRatio="none" class="fill" aria-hidden="true">
      <defs><linearGradient id="hm-lin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dcd2"/><stop offset="1" stop-color="#e7b7aa"/></linearGradient>
      <pattern id="hm-lat" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H14M0 0V14" stroke="#b46a3c" stroke-opacity=".25" stroke-width=".7"/></pattern></defs>
      <path d="M0 0 L300 0 L150 102Z" fill="url(#hm-lin)"/><path d="M0 0 L300 0 L150 102Z" fill="url(#hm-lat)"/>
      <path d="M0 0 L150 102 L300 0" stroke="#d9985a" stroke-width="1.6" fill="none"/>
    </svg>`

  const seal = `<svg viewBox="0 0 100 100" aria-hidden="true">
      <defs><radialGradient id="hm-wax" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ffe0dd"/><stop offset=".45" stop-color="#e5a1a3"/><stop offset="1" stop-color="#a9585d"/></radialGradient>
      <radialGradient id="hm-wax2" cx="60%" cy="70%" r="80%"><stop offset="0" stop-color="#ffe0dd"/><stop offset=".5" stop-color="#dd979a"/><stop offset="1" stop-color="#b4666a"/></radialGradient></defs>
      <path d="M50 3 C62 2 72 7 81 14 C91 21 97 32 97 45 C98 59 93 71 84 81 C75 91 63 97 50 97 C37 98 25 93 16 83 C7 73 2 60 3 47 C4 33 10 21 20 13 C30 6 40 3 50 3Z" fill="url(#hm-wax)"/>
      <circle cx="50" cy="50" r="35" fill="none" stroke="#8c3f44" stroke-opacity=".5" stroke-width="2"/><circle cx="50" cy="50" r="31" fill="url(#hm-wax2)"/><circle cx="50" cy="50" r="31" fill="none" stroke="#fff0ee" stroke-opacity=".55" stroke-width="1"/>
      <text x="50" y="61" text-anchor="middle" font-family="'Great Vibes', cursive" font-size="34" fill="#fff0ee" fill-opacity=".8" transform="translate(.8 .8)">K &amp; D</text>
      <text x="50" y="61" text-anchor="middle" font-family="'Great Vibes', cursive" font-size="34" fill="#7a3338">K &amp; D</text>
      <path d="M30 33 Q50 24 70 33" fill="none" stroke="#fff6f4" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
    </svg>`

  const lanterns = Array.from({ length: 9 }, (_, i) => `<i class="hm-lan" style="left:${8 + ((i * 41) % 84)}%;--d:${(i % 5) * 0.9}s;--t:${7 + (i % 4)}s;--s:${0.7 + (i % 3) * 0.3}"></i>`).join('')

  const html = `
    <div class="hm-bg"></div>
    <div class="hm-scene">${scene}</div>
    <div class="hm-lanterns" aria-hidden="true">${lanterns}</div>
    <div class="hm-swan hm-swanA">${swan('')}${swan('refl')}<i class="hm-ring"></i></div>
    <div class="hm-swan hm-swanB">${swan('')}${swan('refl')}<i class="hm-ring"></i></div>
    <div class="hm-burst"></div>
    <div class="hm-env hm-back"></div>
    <div class="hm-env hm-front">${pocket}</div>
    <div class="hm-env hm-flap"><div class="hm-face hm-out">${flapOut}</div><div class="hm-face hm-in">${flapIn}</div></div>
    <div class="hm-seal"><div class="hm-seal__h hm-seal__l">${seal}</div><div class="hm-seal__h hm-seal__r">${seal}</div></div>
    <div class="hm-flash"></div>`

  return { html, ms: 7940 }
})()

FilmKit.start({ opener: FilmOpener, families: 'ivory', lights: 'lotus', note: 'letter', shower: { title: 'Send your love', button: 'Send petals ✦', kind: 'petal' }, layout: 'zigzag', celTitle: 'Rasms & celebrations', fx: 'petal' })

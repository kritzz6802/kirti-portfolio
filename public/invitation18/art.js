/* =============================================================================
   Art — the illustrated set, drawn as SVG (nothing to download, sharp on any screen).
   One shared set sits behind every scene, like a single camera shot that moves:

     Art.land()   hills, palace, garden, terrace, sacred fire, the couple, lotus urns
     Art.frame()  the carved sandstone arch, fairy lights, chandelier, hanging flowers

   Coordinates: viewBox "-40 0 440 640". The card itself is 0..360 wide; the extra 40 on
   each side keeps the art whole on tall phones (the set is scaled to the screen height).
   ========================================================================== */

'use strict'

const Art = (() => {
  const f = (n) => +n.toFixed(1)

  // a small seeded random, so the flowers and lights are the same on every load
  function rng(seed) {
    return () => {
      seed = (seed + 0x6d2b79f5) | 0
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
  }

  /* ---------------------------------------------------------------- shared gradients, patterns and pieces */
  function defs() {
    return `<defs>
      <linearGradient id="gStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcae84"/><stop offset=".55" stop-color="#c4916a"/><stop offset="1" stop-color="#a97550"/></linearGradient>
      <linearGradient id="gPalace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efc56e"/><stop offset=".6" stop-color="#d79e43"/><stop offset="1" stop-color="#b8802f"/></linearGradient>
      <linearGradient id="gPalaceDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf9a43"/><stop offset="1" stop-color="#a06c27"/></linearGradient>
      <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d98a"/><stop offset=".5" stop-color="#d9a940"/><stop offset="1" stop-color="#a97a22"/></linearGradient>
      <linearGradient id="gSilver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".5" stop-color="#c3cad2"/><stop offset="1" stop-color="#8d96a1"/></linearGradient>
      <linearGradient id="gLotus" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8579a"/><stop offset="1" stop-color="#fbc3d9"/></linearGradient>
      <linearGradient id="gLotusD" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#cf3b80"/><stop offset="1" stop-color="#f08cb6"/></linearGradient>
      <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecdccb"/><stop offset="1" stop-color="#d8c1a8"/></linearGradient>
      <linearGradient id="gLawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86b46b"/><stop offset="1" stop-color="#5f9455"/></linearGradient>
      <linearGradient id="gLehenga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9192f"/><stop offset="1" stop-color="#8e0f23"/></linearGradient>
      <linearGradient id="gSherwani" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#efe7d1"/><stop offset=".5" stop-color="#fbf6e8"/><stop offset="1" stop-color="#e9e0c8"/></linearGradient>
      <radialGradient id="gFlame" cx=".5" cy=".85" r=".8"><stop offset="0" stop-color="#fff6b0"/><stop offset=".45" stop-color="#ffb02e"/><stop offset="1" stop-color="#e8470f"/></radialGradient>
      <radialGradient id="gGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
      <radialGradient id="gChand" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff0c0" stop-opacity=".7"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></radialGradient>
      <pattern id="pDots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.2" cy="2.2" r="1.25" fill="#f8e2a8"/><circle cx="6.7" cy="6.7" r="1.25" fill="#f8e2a8"/></pattern>
      <pattern id="pJaali" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M7 1 L13 7 L7 13 L1 7Z" fill="none" stroke="#6b3d22" stroke-width=".9"/><circle cx="7" cy="7" r="1.3" fill="#6b3d22"/></pattern>
      <pattern id="pBalu" width="13" height="30" patternUnits="userSpaceOnUse"><path d="M6.5 0 C9 4 9 6 7.6 8 C11 11 11 15 8 18 C9.5 22 10 26 10.5 30 H2.5 C3 26 3.5 22 5 18 C2 15 2 11 5.4 8 C4 6 4 4 6.5 0Z" fill="#ece3d4" stroke="#b9ad9a" stroke-width=".7"/></pattern>
      <clipPath id="cFloor"><rect x="-40" y="512" width="440" height="200"/></clipPath>

      <!-- a lotus, base at 0,0 -->
      <g id="lotus">
        <path d="M0 0 C-14 -2 -23 -9 -25 -20 C-15 -17 -6 -10 0 0Z" fill="url(#gLotusD)"/>
        <path d="M0 0 C14 -2 23 -9 25 -20 C15 -17 6 -10 0 0Z" fill="url(#gLotusD)"/>
        <path d="M0 0 C-11 -4 -15 -17 -12 -29 C-4 -21 -1 -10 0 0Z" fill="url(#gLotus)"/>
        <path d="M0 0 C11 -4 15 -17 12 -29 C4 -21 1 -10 0 0Z" fill="url(#gLotus)"/>
        <path d="M0 0 C-7 -7 -7 -23 0 -34 C7 -23 7 -7 0 0Z" fill="#fde0ec"/>
        <path d="M0 -4 C-3 -12 -3 -22 0 -30" stroke="#e8579a" stroke-width=".7" fill="none" opacity=".5"/>
      </g>

      <!-- a small chhatri (domed pavilion), base centre at 0,0 -->
      <g id="chhatri">
        <rect x="-11" y="-3" width="22" height="3" fill="url(#gPalaceDark)"/>
        <rect x="-9" y="-17" width="2.4" height="14" fill="#e3b457"/><rect x="-1.2" y="-17" width="2.4" height="14" fill="#e3b457"/><rect x="6.6" y="-17" width="2.4" height="14" fill="#e3b457"/>
        <rect x="-11" y="-19" width="22" height="3" fill="url(#gPalace)"/>
        <path d="M-10 -19 C-10 -31 10 -31 10 -19Z" fill="#f2cd7a"/>
        <path d="M-10 -19 C-10 -31 -2 -33 0 -31 C-5 -29 -7 -25 -7 -19Z" fill="#fff0b8" opacity=".55"/>
        <rect x="-.9" y="-37" width="1.8" height="7" fill="#b88a2c"/><circle cx="0" cy="-38" r="1.5" fill="#d9a940"/>
      </g>
    </defs>`
  }

  /* ---------------------------------------------------------------- helpers for hand-drawn pieces */
  const lotusUse = (x, y, s = 1, r = 0) => `<use href="#lotus" transform="translate(${f(x)} ${f(y)}) rotate(${r}) scale(${s})"/>`

  // a gold bowl of lotuses, base at x,y (the bowl's foot)
  function lotusUrn(x, y, s = 1) {
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">
      <path d="M-4 -10 H4 L7 -2 H-7Z" fill="url(#gGold)"/><path d="M-16 0 H16 L12 4 H-12Z" fill="url(#gGold)"/>
      <path d="M-30 -34 C-30 -14 -16 -10 0 -10 C16 -10 30 -14 30 -34Z" fill="url(#gGold)"/>
      <path d="M-30 -34 C-30 -14 -22 -11 -12 -10 C-24 -16 -26 -26 -26 -34Z" fill="#fff3c0" opacity=".5"/>
      <ellipse cx="0" cy="-34" rx="30" ry="5.5" fill="#8f6a1d"/><ellipse cx="0" cy="-34.6" rx="27" ry="4" fill="#3c6b3f"/>
      <path d="M-28 -24 H28 M-25 -17 H25" stroke="#a97a22" stroke-width=".8" opacity=".6"/>
      ${lotusUse(-17, -36, 0.9, -18)}${lotusUse(17, -36, 0.9, 18)}${lotusUse(-6, -37, 1.05, -6)}${lotusUse(8, -37, 1.1, 8)}${lotusUse(0, -38, 1.2, 0)}
    </g>`
  }

  // a silver bowl heaped with white blossoms
  function whiteBowl(x, y, s = 1, seed = 3) {
    const r = rng(seed)
    let blooms = ''
    for (let i = 0; i < 34; i++) {
      const a = r() * Math.PI
      const bx = Math.cos(a) * (8 + r() * 26) * (r() < 0.5 ? -1 : 1)
      const by = -26 - Math.sin(a) * (18 + r() * 14)
      const sz = 3.4 + r() * 3
      blooms += `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(sz)}" fill="#fdfcf6"/><circle cx="${f(bx + 1)}" cy="${f(by + 1.2)}" r="${f(sz * 0.55)}" fill="#e3e9e1"/>`
    }
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">
      <ellipse cx="-12" cy="-34" rx="10" ry="4" fill="#4d8a46" transform="rotate(-24 -12 -34)"/><ellipse cx="14" cy="-34" rx="10" ry="4" fill="#4d8a46" transform="rotate(26 14 -34)"/>
      <path d="M-30 -26 C-30 -8 -16 -2 0 -2 C16 -2 30 -8 30 -26Z" fill="url(#gSilver)"/>
      <ellipse cx="0" cy="-26" rx="30" ry="5" fill="#8d96a1"/>
      ${blooms}
    </g>`
  }

  // a leafy plant fan (banana-leaf like)
  function leafFan(x, y, s = 1, flip = 1) {
    const leaves = [-62, -36, -12, 12, 38]
      .map((a, i) => `<path d="M0 0 C${-9 * flip} -22 ${-6 * flip} -52 0 -68 C${8 * flip} -52 ${11 * flip} -22 0 0Z" fill="${['#3f8a62', '#4f9e6f', '#2f7857', '#5bab7a', '#3a8560'][i]}" transform="rotate(${a * flip})"/>`)
      .join('')
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">${leaves}</g>`
  }

  function tree(x, y, s = 1) {
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">
      <rect x="-3" y="-4" width="6" height="40" fill="#6b4a30"/>
      <circle cx="-16" cy="-26" r="22" fill="#4d8a3f"/><circle cx="14" cy="-30" r="24" fill="#5c9c48"/><circle cx="0" cy="-48" r="22" fill="#6aa94f"/>
      <circle cx="-10" cy="-52" r="9" fill="#8cc06a" opacity=".7"/><circle cx="20" cy="-36" r="7" fill="#e9a3b4" opacity=".5"/><circle cx="-24" cy="-24" r="6" fill="#e9a3b4" opacity=".45"/>
    </g>`
  }

  /* ---------------------------------------------------------------- the palace windows (shared by the building and the glow layer) */
  function windows() {
    const win = (x, y, w = 11, h = 20) => `<path d="M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h}Z"/>`
    const wing = `${[70, 86, 102, 118].map((x) => win(x, 430, 10, 16)).join('')}${[70, 86, 102, 118].map((x) => win(x, 452, 10, 16)).join('')}${win(36, 412, 12, 22)}${win(36, 440, 12, 22)}`
    return `${wing}<g transform="translate(360 0) scale(-1 1)">${wing}</g>
      ${[150, 168, 186, 204].map((x) => win(x, 400, 11, 20)).join('')}${[150, 204].map((x) => win(x, 440, 11, 22)).join('')}
      <path d="M166 458 V447 A7 7 0 0 1 180 447 V458Z"/><path d="M180 458 V447 A7 7 0 0 1 194 447 V458Z"/>`
  }

  /* ---------------------------------------------------------------- the palace (centre 180, base y 470) */
  function palace() {
    // one wing, drawn for the left side and mirrored to the right
    const wing = `
      <rect x="62" y="424" width="80" height="46" fill="url(#gPalace)"/>
      <rect x="62" y="418" width="80" height="6" fill="#c98f3a"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${63 + i * 9}" y="413" width="5" height="5" fill="#d9a343"/>`).join('')}
      <rect x="62" y="446" width="80" height="2.4" fill="#b87f2c"/>
      <use href="#chhatri" x="76" y="418"/><use href="#chhatri" x="128" y="418"/>
      <rect x="26" y="402" width="38" height="68" fill="url(#gPalaceDark)"/>
      <rect x="26" y="396" width="38" height="6" fill="#c98f3a"/>
      <use href="#chhatri" x="45" y="396" transform="translate(0 0)"/>
      <rect x="86" y="432" width="2" height="38" fill="#b87f2c" opacity=".55"/>`
    return `<g class="palace">
      <g>${wing}<g transform="translate(360 0) scale(-1 1)">${wing}</g></g>
      <rect x="138" y="394" width="84" height="76" fill="url(#gPalace)"/>
      <rect x="132" y="388" width="96" height="7" fill="#c98f3a"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${134 + i * 8}" y="383" width="5" height="5" fill="#d9a343"/>`).join('')}
      <rect x="138" y="420" width="84" height="2.6" fill="#b87f2c"/>
      <rect x="160" y="436" width="40" height="22" fill="#e6b657"/><rect x="156" y="432" width="48" height="5" fill="#c98f3a"/>
      <use href="#chhatri" x="180" y="383" transform="translate(0 0) scale(1.35)" style="transform-origin:180px 383px"/>
      <use href="#chhatri" x="146" y="383"/><use href="#chhatri" x="214" y="383"/>
      <g class="palace__win">${windows()}</g>
    </g>`
  }

  /* ---------------------------------------------------------------- the whole landscape */
  function land() {
    const hills = `
      <path class="hill hill--a" d="M-40 392 C10 366 50 350 100 356 C150 336 205 342 255 354 C315 346 365 360 400 376 V520 H-40Z"/>
      <path class="hill hill--b" d="M-40 414 C30 384 80 376 130 388 C190 372 250 378 300 390 C350 382 380 394 400 402 V520 H-40Z"/>`
    const garden = `
      <rect x="-40" y="462" width="440" height="440" fill="url(#gLawn)"/>
      ${tree(14, 436, 1.05)}${tree(346, 440, 1.0)}${tree(-22, 446, 0.9)}${tree(386, 448, 0.9)}
      ${leafFan(40, 478, 1.05)}${leafFan(318, 478, 1.05, -1)}${leafFan(70, 480, 0.8, -1)}${leafFan(290, 480, 0.8)}
      <g class="roses">${[[96, 472], [110, 476], [252, 473], [268, 477], [50, 478], [310, 478]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${5 + (i % 2)}" fill="${i % 2 ? '#f1a4b6' : '#e8798f'}"/><circle cx="${x - 1}" cy="${y - 1}" r="2" fill="#fbd0da" opacity=".8"/>`).join('')}</g>`

    // balustrade and floor (the terrace the couple stand on)
    const lines = [-420, -260, -120, 10, 100, 180, 260, 350, 480, 620, 780].map((x) => `<line x1="180" y1="404" x2="${x}" y2="720"/>`).join('')
    const rows = [528, 548, 574, 608, 654].map((y) => `<line x1="-40" y1="${y}" x2="400" y2="${y}"/>`).join('')
    const terrace = `
      <rect x="-40" y="512" width="440" height="200" fill="url(#gFloor)"/>
      <g clip-path="url(#cFloor)" stroke="#b79d82" stroke-width=".9" opacity=".34">${lines}${rows}</g>
      <rect x="-40" y="474" width="440" height="7" fill="#e2d8c8"/><rect x="-40" y="480" width="440" height="26" fill="url(#pBalu)"/>
      <rect x="-40" y="506" width="440" height="7" fill="#d6cab8"/>
      ${[-24, 90, 270, 384].map((x) => `<rect x="${x}" y="462" width="14" height="52" fill="#e9dfcf" stroke="#b9ad9a" stroke-width=".8"/><rect x="${x - 2}" y="458" width="18" height="6" fill="#dcd0be"/><circle cx="${x + 7}" cy="455" r="4.6" fill="#e2d8c8"/>`).join('')}`

    // sacred fire on its stepped platform; local origin 0,0 = top front edge of the top slab
    const fire = `
      <g transform="translate(180 566)">
        <polygon points="-62,38 62,38 68,44 -68,44" fill="#a85d34"/><rect x="-68" y="44" width="136" height="10" fill="#7a3f22"/>
        <polygon points="-50,16 50,16 56,22 -56,22" fill="#b86b3d"/><rect x="-56" y="22" width="112" height="10" fill="#8c4a29"/>
        <polygon points="-40,0 40,0 46,6 -46,6" fill="#c47c48"/><rect x="-46" y="6" width="92" height="10" fill="#9a5630"/>
        <g stroke="#6a361c" stroke-width=".8" opacity=".5"><path d="M-46 11 H46 M-56 27 H56 M-68 49 H68"/></g>
        <rect x="-22" y="-5" width="44" height="6" rx="2" fill="#4b2a16"/><rect x="-16" y="-9" width="32" height="5" rx="2" fill="#5e3820"/>
        <circle class="fire__glow" cx="0" cy="-30" r="52" fill="url(#gGlow)"/>
        <g class="flame">
          <path class="flame__a" d="M0 -9 C-17 -12 -20 -32 -10 -44 C-8 -34 -4 -32 -2 -40 C-1 -52 7 -58 4 -68 C16 -56 20 -42 18 -28 C17 -18 10 -10 0 -9Z" fill="#e8470f"/>
          <path class="flame__b" d="M0 -9 C-11 -11 -13 -26 -6 -36 C-4 -28 -1 -27 0 -33 C2 -42 8 -46 7 -54 C14 -44 15 -32 13 -24 C12 -16 8 -10 0 -9Z" fill="url(#gFlame)"/>
          <path class="flame__c" d="M0 -9 C-6 -10 -7 -20 -3 -26 C-1 -22 1 -22 2 -28 C6 -22 7 -14 4 -11 C3 -9.5 1 -9 0 -9Z" fill="#fff6c0"/>
        </g>
        ${[[-8, -52, 0], [6, -60, 1.2], [-3, -66, 2.2], [11, -48, 0.7], [-12, -58, 1.8]].map(([x, y, d]) => `<circle class="spark" cx="${x}" cy="${y}" r="1.2" fill="#ffd77a" style="animation-delay:${d}s"/>`).join('')}
        <!-- kalash on the steps -->
        ${[-62, 62].map((x) => `<g transform="translate(${x} 22)"><path d="M-7 -14 C-9 -6 -7 0 0 0 C7 0 9 -6 7 -14Z" fill="url(#gGold)"/><ellipse cx="0" cy="-14" rx="7" ry="2" fill="#a97a22"/><ellipse cx="0" cy="-19" rx="5" ry="5.6" fill="#7a3f22"/><path d="M-6 -17 L-12 -24 M6 -17 L12 -24 M0 -23 L0 -30" stroke="#3f8a4b" stroke-width="3" stroke-linecap="round"/></g>`).join('')}
      </g>`

    const couple = `
      <g class="couple" transform="translate(180 566) scale(.94)">
        ${groom()}${bride()}
      </g>`

    const near = `
      ${lotusUrn(-4, 590, 0.82)}${lotusUrn(366, 584, 0.8)}
      ${whiteBowl(52, 606, 1.02, 5)}${whiteBowl(310, 598, 0.95, 9)}${whiteBowl(-18, 582, 0.8, 2)}${whiteBowl(386, 576, 0.78, 7)}
      ${lotusUrn(28, 650, 1.25)}${lotusUrn(150, 662, 1.55)}${lotusUrn(268, 660, 1.45)}${lotusUrn(352, 650, 1.2)}`

    const svg = (cls, inner) => `<svg class="${cls}" viewBox="-40 0 440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${inner}</svg>`
    // back: hills + palace (the lit windows go on top); garden: trees and lawn in front of the palace; front: terrace, fire, couple, urns
    return {
      back: svg('art', `<g class="land land--far">${hills}${palace()}</g>`),
      garden: svg('art', `<g class="land land--far">${garden}</g>`),
      front: svg('art', `<g class="land land--mid">${terrace}${couple}${fire}</g><g class="land land--near">${near}</g>`),
    }
  }

  /* ---------------------------------------------------------------- the couple (feet at y 0, fire is at x 0) */
  function groom() {
    const beads = (d, w = 5.4) => `<path d="${d}" fill="none" stroke="#6f9a58" stroke-width="${w + 1.4}" stroke-dasharray="6 3" stroke-linecap="round" opacity=".9"/><path d="${d}" fill="none" stroke="#fffdf6" stroke-width="${w}" stroke-dasharray=".1 5.6" stroke-linecap="round"/>`
    return `<g class="groom" style="transform-origin:-52px 0">
      <path d="M-64 -70 L-63 -7 L-52 -7 L-52 -70Z" fill="#f0e9d6"/><path d="M-52 -70 L-52 -7 L-41 -7 L-40 -70Z" fill="#e8dfc8"/>
      <path d="M-63 -22 H-52 M-63 -14 H-52 M-52 -22 H-41 M-52 -14 H-41" stroke="#cdbf9f" stroke-width=".9"/>
      <path d="M-66 -7 H-51 C-50 0 -54 3 -64 3 C-68 2 -68 -3 -66 -7Z" fill="#b8893f"/><path d="M-53 -7 H-38 C-37 0 -41 3 -51 3 C-55 2 -55 -3 -53 -7Z" fill="#b8893f"/>
      <!-- the hanging arm -->
      <path d="M-76 -124 C-82 -108 -86 -88 -86 -66 L-76 -64 C-74 -84 -72 -104 -70 -122Z" fill="url(#gSherwani)" stroke="#d6c9a6" stroke-width=".8"/>
      <circle cx="-82" cy="-62" r="5" fill="#d9a37a"/>
      <!-- sherwani -->
      <path d="M-77 -125 C-80 -100 -83 -80 -86 -50 L-18 -50 C-22 -80 -24 -100 -27 -125 C-38 -133 -66 -133 -77 -125Z" fill="url(#gSherwani)" stroke="#d6c9a6" stroke-width=".8"/>
      <rect x="-86" y="-58" width="68" height="8" fill="#8f9f60"/><path d="M-86 -60.4 H-18" stroke="#d9a940" stroke-width="1.4"/><path d="M-86 -56 H-18" stroke="#fff6d8" stroke-width=".8" stroke-dasharray="2 2"/>
      <path d="M-52 -128 V-58" stroke="#cbbd98" stroke-width="1"/>${[-112, -100, -88, -76, -66].map((y) => `<circle cx="-48.6" cy="${y}" r="1.5" fill="#d9a940"/>`).join('')}
      <g fill="#d9a940" opacity=".8">${[[-70, -108], [-34, -108], [-72, -92], [-32, -92], [-74, -76], [-30, -76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join('')}</g>
      <path d="M-63 -128 Q-52 -121 -41 -128 L-41 -133 Q-52 -127 -63 -133Z" fill="#efe6cc" stroke="#d9a940" stroke-width="1"/>
      ${beads('M-66 -127 C-66 -98 -58 -82 -52 -78 C-46 -82 -38 -98 -38 -127')}
      <rect x="-56" y="-137" width="8" height="9" fill="#d9a37a"/>
      <!-- head -->
      <ellipse cx="-64.2" cy="-147" rx="2.6" ry="4" fill="#d19869"/><ellipse cx="-39.8" cy="-147" rx="2.6" ry="4" fill="#d19869"/>
      <ellipse cx="-52" cy="-147" rx="12.6" ry="14.6" fill="#dca97f"/>
      <path d="M-64 -150 C-65 -172 -39 -172 -40 -150 C-45 -158 -59 -158 -64 -150Z" fill="#f7f1de" stroke="#c9a24a" stroke-width="1"/>
      <path d="M-63 -158 C-55 -164 -49 -164 -41 -158" stroke="#d9a940" stroke-width="2" fill="none"/>
      <path d="M-68 -156 C-78 -151 -78 -138 -71 -132" stroke="#f7f1de" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="-52" cy="-163" r="3.2" fill="#d9a940"/><circle cx="-52" cy="-163" r="1.3" fill="#e8579a"/><path d="M-50 -166 C-47 -176 -41 -181 -43 -170" stroke="#d9a940" stroke-width="1.6" fill="none"/>
      <ellipse cx="-57" cy="-148" rx="1.5" ry="2" fill="#2b1a12"/><ellipse cx="-47" cy="-148" rx="1.5" ry="2" fill="#2b1a12"/>
      <path d="M-59.4 -152 q2.4 -1.6 4.8 0 M-49.4 -152 q2.4 -1.6 4.8 0" stroke="#2b1a12" stroke-width="1.1" fill="none" stroke-linecap="round"/>
      <path d="M-52 -146 v4 q-1.4 1 -2.4 .6" stroke="#b27a52" stroke-width=".9" fill="none"/>
      <path d="M-56 -141.6 Q-52 -144 -48 -141.6" stroke="#2b1a12" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M-55.6 -138.6 Q-52 -136 -48.4 -138.6" stroke="#8a3b2a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
      <circle cx="-59" cy="-141" r="2.4" fill="#e88a7a" opacity=".3"/><circle cx="-45" cy="-141" r="2.4" fill="#e88a7a" opacity=".3"/>
      <!-- the raised arm, reaching up to hold her hand -->
      <path d="M-33 -124 C-26 -136 -18 -150 -9 -166" stroke="#e6dcc0" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M-33 -124 C-26 -136 -18 -150 -9 -166" stroke="url(#gSherwani)" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M-11 -166 C-8 -172 -5 -177 -2 -181" stroke="#dca97f" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M-14 -162 L-8 -168" stroke="#d9a940" stroke-width="3.4" stroke-linecap="round"/>
    </g>`
  }

  function bride() {
    const beads = (d, w = 5) => `<path d="${d}" fill="none" stroke="#6f9a58" stroke-width="${w + 1.4}" stroke-dasharray="6 3" stroke-linecap="round" opacity=".9"/><path d="${d}" fill="none" stroke="#fffdf6" stroke-width="${w}" stroke-dasharray=".1 5.4" stroke-linecap="round"/>`
    return `<g class="bride" style="transform-origin:36px 0">
      <!-- lehenga -->
      <path d="M18 -86 C8 -58 -10 -24 -26 -2 L98 -2 C84 -24 64 -58 54 -86Z" fill="url(#gLehenga)"/>
      <path d="M18 -86 C8 -58 -10 -24 -26 -2 L98 -2 C84 -24 64 -58 54 -86Z" fill="url(#pDots)" opacity=".85"/>
      <path d="M26 -86 L10 -4 M36 -86 L36 -4 M46 -86 L62 -4" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
      <path d="M-26 -2 L98 -2 L95 -12 L-23 -12Z" fill="#e4b64f"/><path d="M-24.4 -7 H96.4" stroke="#fff3cc" stroke-width="1.2" stroke-dasharray="3 2"/><path d="M-22 -14.4 L94 -14.4" stroke="#e4b64f" stroke-width="1.4"/>
      <!-- the arm holding the skirt -->
      <path d="M50 -124 C58 -112 64 -100 62 -90" stroke="#a9132b" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M62 -96 C62 -92 62 -90 61 -87" stroke="#e8b48f" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="61" cy="-85" r="4.2" fill="#e8b48f"/>
      <!-- choli and waist -->
      <path d="M24 -128 C22 -112 22 -102 24 -96 L48 -96 C50 -102 50 -112 48 -128Z" fill="#a9132b"/>
      <path d="M24 -128 C22 -112 22 -102 24 -96" stroke="#e4b64f" stroke-width="1.4" fill="none"/><path d="M48 -128 C50 -112 50 -102 48 -96" stroke="#e4b64f" stroke-width="1.4" fill="none"/>
      <rect x="24" y="-96" width="24" height="12" fill="#e8b48f"/><rect x="22" y="-87" width="28" height="4.6" rx="1.5" fill="#e4b64f"/>
      <!-- the veil, falling behind and in front -->
      <path d="M22 -168 C6 -156 0 -118 6 -78 L22 -96 C16 -118 22 -140 28 -156Z" fill="#c4182e" opacity=".88" stroke="#e4b64f" stroke-width="1"/>
      <path d="M50 -168 C66 -156 72 -118 66 -78 L50 -96 C56 -118 50 -140 44 -156Z" fill="#c4182e" opacity=".88" stroke="#e4b64f" stroke-width="1"/>
      <path d="M22 -126 C34 -112 46 -100 58 -80 L64 -84 C52 -106 40 -118 28 -131Z" fill="#c4182e" opacity=".92" stroke="#e4b64f" stroke-width="1"/>
      ${beads('M26 -128 C26 -104 33 -92 36 -88 C39 -92 46 -104 46 -128')}${beads('M24 -126 C24 -98 32 -80 36 -74 C40 -80 48 -98 48 -126', 4.2)}
      <path d="M28 -126 Q36 -118 44 -126" stroke="#e4b64f" stroke-width="2" fill="none"/><circle cx="36" cy="-119" r="2.2" fill="#e8579a"/>
      <rect x="32" y="-138" width="8" height="10" fill="#e8b48f"/>
      <!-- head -->
      <ellipse cx="36" cy="-149" rx="12" ry="14" fill="#ebb893"/>
      <path d="M23.6 -152 C22 -171 50 -171 48.4 -152 C44 -160 29 -160 23.6 -152Z" fill="#2b1a12"/>
      <path d="M22 -152 C19 -179 53 -179 50 -152 C45 -164 27 -164 22 -152Z" fill="#c4182e" stroke="#e4b64f" stroke-width="1.2"/>
      <path d="M36 -166 V-156" stroke="#e4b64f" stroke-width="1"/><circle cx="36" cy="-154.4" r="2" fill="#e4b64f"/><circle cx="36" cy="-154.4" r=".9" fill="#c4182e"/>
      <ellipse cx="31" cy="-150" rx="1.4" ry="1.9" fill="#2b1a12"/><ellipse cx="41" cy="-150" rx="1.4" ry="1.9" fill="#2b1a12"/>
      <path d="M28.8 -153.6 q2.2 -1.6 4.4 0 M38.8 -153.6 q2.2 -1.6 4.4 0" stroke="#2b1a12" stroke-width="1" fill="none" stroke-linecap="round"/>
      <path d="M36 -148 v3.6" stroke="#bd8660" stroke-width=".9" fill="none"/><circle cx="34.2" cy="-143.8" r=".7" fill="#e4b64f"/>
      <path d="M32.4 -140.6 Q36 -138 39.6 -140.6 Q36 -139.4 32.4 -140.6Z" fill="#b3122e" stroke="#b3122e" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="26.5" cy="-144" r="2.3" fill="#f4a0a0" opacity=".3"/><circle cx="45.5" cy="-144" r="2.3" fill="#f4a0a0" opacity=".3"/>
      <circle cx="23.6" cy="-144" r="1.7" fill="#e4b64f"/><path d="M23.6 -142.4 v4" stroke="#e4b64f" stroke-width="1.4"/><circle cx="48.4" cy="-144" r="1.7" fill="#e4b64f"/><path d="M48.4 -142.4 v4" stroke="#e4b64f" stroke-width="1.4"/>
      <!-- the raised arm, her hand in his -->
      <path d="M26 -124 C18 -136 10 -150 4 -168" stroke="#a9132b" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M5 -166 C3 -172 1 -177 0 -180" stroke="#e8b48f" stroke-width="5.4" stroke-linecap="round" fill="none"/>
      <path d="M6 -164 L2 -170" stroke="#e4b64f" stroke-width="3" stroke-linecap="round"/><path d="M3.4 -168.6 L1.4 -172" stroke="#c4182e" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="-1" cy="-182" r="4.6" fill="#e8b48f"/>
    </g>`
  }

  /* ---------------------------------------------------------------- the carved arch, lights, chandelier, flowers */
  function chandelier() {
    const gold = '#d6ab4b'
    const gem = (x, y, w, h) => `<path d="M${f(x)} ${f(y - h / 2)} L${f(x + w / 2)} ${f(y)} L${f(x)} ${f(y + h / 2)} L${f(x - w / 2)} ${f(y)}Z" fill="#f4f9ff" fill-opacity=".92" stroke="#b9c8dc" stroke-width=".5"/>`
    const drop = (x, y, len, w = 3.4) => `<path d="M${f(x)} ${f(y)} L${f(x - w / 2)} ${f(y + len * 0.55)} L${f(x)} ${f(y + len)} L${f(x + w / 2)} ${f(y + len * 0.55)}Z" fill="#f4f9ff" fill-opacity=".92" stroke="#b9c8dc" stroke-width=".5"/>`
    const column = [24, 31, 39, 48, 57, 66].map((y, i) => gem(0, y, [10, 12, 15, 17, 14, 10][i], [9, 11, 13, 14, 12, 9][i])).join('')
    const cup = (x, y) => `<path d="M${f(x - 3.6)} ${f(y)} h7.2 l-1.6 4.4 h-4z" fill="${gold}"/><rect x="${f(x - 1.5)}" y="${f(y - 9)}" width="3" height="9" fill="#fff8e6"/><ellipse class="candle" cx="${f(x)}" cy="${f(y - 11.6)}" rx="1.8" ry="3" fill="#ffd36b"/><circle cx="${f(x)}" cy="${f(y - 11.6)}" r="6.5" fill="url(#gChand)"/>`
    const arm = (side, y, reach, rise) => {
      const ex = side * reach
      const ey = y - rise
      return `<path d="M0 ${y} C${f(side * reach * 0.45)} ${y + 7} ${ex} ${y + 5} ${ex} ${ey}" stroke="${gold}" stroke-width="1.6" fill="none" stroke-linecap="round"/>${cup(ex, ey)}${drop(ex, ey + 4.4, 9, 3)}${drop(side * reach * 0.5, y + 6.2, 7, 2.6)}`
    }
    return `<g class="chandelier">
      <circle cx="0" cy="48" r="72" fill="url(#gChand)" class="chandelier__glow"/>
      <path d="M0 0 V19" stroke="#c4a35a" stroke-width="1.4" stroke-dasharray="2.4 1.6"/>
      <path d="M-6 21 Q0 17 6 21 L4 25 H-4Z" fill="${gold}"/>
      ${column}
      ${arm(-1, 36, 10, 9)}${arm(1, 36, 10, 9)}${arm(-1, 44, 26, 6)}${arm(1, 44, 26, 6)}${arm(-1, 54, 42, 2)}${arm(1, 54, 42, 2)}
      <path d="M-42 56 Q-21 70 0 64 Q21 70 42 56" stroke="#e8f1fb" stroke-width="1.3" fill="none" stroke-dasharray=".1 3" stroke-linecap="round"/>
      ${[-30, -20, -10, 0, 10, 20, 30].map((x, i) => drop(x, 66 - Math.abs(x) * 0.08, 9 + (3 - Math.abs(i - 3)) * 3)).join('')}
    </g>`
  }

  // sample a cubic Bezier
  const bez = (p, t) => {
    const u = 1 - t
    return [u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0], u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]]
  }

  // a hanging flower vine along one cubic curve
  function vine(p, seed, { n = 12, flowers = ['#b3122e', '#c9302f', '#e8873a'], size = 1 } = {}) {
    const r = rng(seed)
    const stem = `<path d="M${p[0]} C${p[1]} ${p[2]} ${p[3]}" stroke="#5a7a3a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
    let bits = ''
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 1)
      const [x, y] = bez(p, t)
      const [x2, y2] = bez(p, Math.min(1, t + 0.04))
      const ang = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI
      const side = i % 2 ? 1 : -1
      const leaf = ['#4f8a3f', '#6aa347', '#3f7a35'][Math.floor(r() * 3)]
      bits += `<ellipse cx="0" cy="0" rx="${f((6 + r() * 3) * size)}" ry="${f((2.4 + r()) * size)}" fill="${leaf}" transform="translate(${f(x)} ${f(y)}) rotate(${f(ang + side * (40 + r() * 35))}) translate(${f(5 * size)} 0)"/>`
      if (r() < 0.55) {
        const c = flowers[Math.floor(r() * flowers.length)]
        const s = (0.8 + r() * 0.7) * size
        const ox = (r() - 0.5) * 8
        const oy = (r() - 0.5) * 6
        bits += `<g transform="translate(${f(x + ox)} ${f(y + oy)}) scale(${f(s)}) rotate(${f(r() * 72)})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-3.4" rx="2.7" ry="3.8" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="1.6" fill="#f2c14e"/></g>`
      } else if (r() < 0.35) {
        bits += `<circle cx="${f(x + side * 3)}" cy="${f(y + 2)}" r="${f(1.8 * size)}" fill="#e8873a"/>`
      }
    }
    return `<g class="vine" style="transform-origin:${p[0][0]}px ${p[0][1]}px">${stem}${bits}</g>`
  }

  function frame() {
    // the arch opening: scalloped on the shoulders and up the pillars; cusps point into the opening
    const cx = 180
    const cy = 172
    const rx = 150
    const ry = 130
    const N = 10
    const pts = []
    for (let i = 0; i <= N; i++) {
      const th = Math.PI + (Math.PI * i) / N
      pts.push([cx + rx * Math.cos(th), cy + ry * Math.sin(th)])
    }
    // a lobe bulges away from the opening; the contour is traced once, counter-clockwise
    const lobe = (a, b, k = 0.56) => {
      const chord = Math.hypot(b[0] - a[0], b[1] - a[1])
      const rr = f(chord * k)
      return `A${rr} ${rr} 0 0 0 ${f(b[0])} ${f(b[1])}`
    }
    const left = [[30, 304], [30, 260], [30, 216], [30, 172]]
    const right = [[330, 172], [330, 216], [330, 260], [330, 304]]
    const rightUp = [...right].reverse()
    const leftDown = [...left].reverse()
    const overTop = [...pts].reverse()
    let edge = 'L330 304'
    for (let i = 1; i < rightUp.length; i++) edge += ` ${lobe(rightUp[i - 1], rightUp[i], 0.58)}`
    for (let i = 1; i < overTop.length; i++) edge += ` ${lobe(overTop[i - 1], overTop[i])}`
    for (let i = 1; i < leftDown.length; i++) edge += ` ${lobe(leftDown[i - 1], leftDown[i], 0.58)}`
    edge += ' L30 336'
    const fill = `M-40 -10 H400 V336 H330 ${edge} H-40Z`
    const rimLine = `M330 336 ${edge}`

    // fairy lights: swags between every other cusp, a bulb every few units
    const bulbs = []
    const wires = []
    const r = rng(11)
    const rim = [...left.slice(0, -1), ...pts, ...right.slice(1)]
    for (let i = 0; i + 2 < rim.length; i += 2) {
      const a = rim[i]
      const b = rim[i + 2]
      const mx = (a[0] + b[0]) / 2
      const my = (a[1] + b[1]) / 2
      const dx = cx - mx
      const dy = cy - my
      const len = Math.hypot(dx, dy) || 1
      const c = [mx + (dx / len) * 26, my + (dy / len) * 26 + 6]
      wires.push(`<path d="M${f(a[0])} ${f(a[1])} Q${f(c[0])} ${f(c[1])} ${f(b[0])} ${f(b[1])}"/>`)
      for (let k = 1; k < 7; k++) {
        const t = k / 7
        const u = 1 - t
        const x = u * u * a[0] + 2 * u * t * c[0] + t * t * b[0]
        const y = u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]
        bulbs.push(`<g class="bulb" style="animation-delay:${f(r() * 4)}s"><circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#fff3c0" opacity=".28"/><circle cx="${f(x)}" cy="${f(y)}" r="1.9" fill="#fffbe6"/></g>`)
      }
    }
    // loose strands criss-crossing the sky, like the reference
    const strands = [
      [[34, 150], [92, 70], [176, 64]],
      [[326, 150], [268, 70], [184, 64]],
      [[36, 228], [60, 140], [130, 92]],
      [[324, 228], [300, 140], [230, 92]],
    ]
    for (const [a, c, b] of strands) {
      wires.push(`<path d="M${a} Q${c} ${b}"/>`)
      for (let k = 1; k < 9; k++) {
        const t = k / 9
        const u = 1 - t
        const x = u * u * a[0] + 2 * u * t * c[0] + t * t * b[0]
        const y = u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]
        bulbs.push(`<g class="bulb" style="animation-delay:${f(r() * 4)}s"><circle cx="${f(x)}" cy="${f(y)}" r="4.6" fill="#fff3c0" opacity=".26"/><circle cx="${f(x)}" cy="${f(y)}" r="1.7" fill="#fffbe6"/></g>`)
      }
    }

    const vines =
      vine([[56, 92], [78, 128], [46, 150], [66, 190]], 5, { n: 13 }) +
      vine([[304, 96], [282, 130], [316, 152], [296, 188]], 8, { n: 13 }) +
      vine([[26, 246], [50, 276], [20, 310], [44, 350]], 21, { n: 12, size: 1.1 }) +
      vine([[334, 244], [310, 274], [342, 308], [318, 346]], 34, { n: 12, size: 1.1 })

    const corbel = (m) => `<g transform="${m}"><path d="M-40 330 H30 V352 Q12 358 0 376 Q-6 358 -40 354Z" fill="url(#gStone)"/><path d="M30 340 V352 Q12 358 0 376" stroke="#8f5c3a" stroke-width="1.2" fill="none" opacity=".6"/></g>`

    const svg = (cls, inner) => `<svg class="${cls}" viewBox="-40 0 440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${inner}</svg>`
    // the arch and flowers take the colour of the hour; the lights and chandelier are lit, so they sit in their own layer
    return {
      arch: svg('frame', `<g class="arch">
        <path d="${fill}" fill="url(#gStone)"/>
        <path d="${fill}" fill="url(#pJaali)" opacity=".13"/>
        <path d="M14 336 V172 A166 144 0 0 1 346 172 V336" fill="none" stroke="#8d5a3a" stroke-width="1.2" stroke-dasharray="3 3" opacity=".55"/>
        <path d="${rimLine}" fill="none" stroke="#f1d3b1" stroke-width="2.2" opacity=".9"/>
        <path d="${rimLine}" fill="none" stroke="#7a4a2c" stroke-width="1" opacity=".35" transform="translate(0 1.8)"/>
        ${corbel('')}${corbel('translate(360 0) scale(-1 1)')}
      </g>${vines}`),
      lights: svg('frame', `<g class="ghost" opacity=".26"><g transform="translate(96 40) scale(.62)">${chandelier()}</g><g transform="translate(264 40) scale(.62)">${chandelier()}</g></g>
      <g class="lights"><g stroke="#6b4a30" stroke-width=".8" fill="none" opacity=".5">${wires.join('')}</g>${bulbs.join('')}</g>
      <g class="hang" transform="translate(180 42)">${chandelier()}</g>`),
    }
  }

  // lit windows, drawn above the colour grade so they stay bright at night
  function glow() {
    return `<svg class="glow" viewBox="-40 0 440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g class="land land--far"><g fill="#ffe29a" class="glow__win">${windows()}</g></g></svg>`
  }

  return { land, frame, glow, defs, rng, f, lotusUse, lotusUrn, whiteBowl, leafFan, tree, chandelier, vine, groom, bride, palace, windows, bez }
})()

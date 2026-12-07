/* =============================================================================
   Vivah Patra: an ivory lace-embossed envelope unfolds on all four sides into a
   painted garden scene: the couple walk hand in hand towards a floral mandap.
   Drawn in a 360 x 640 box (see .op-box in film-kit/kit.css); timings are in opener.css.
   ========================================================================== */

'use strict'

const FilmOpener = (() => {
  /* ---- the envelope: a 236 x 236 square at (62, 212), four triangular flaps ---------- */
  const lace = `<pattern id="vp-lace" width="22" height="22" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="#b9a07a" stroke-width=".8" stroke-opacity=".75"><circle cx="11" cy="11" r="4.6"/><path d="M11 3q3.4 4 0 8q-3.4 -4 0 -8M11 19q3.4 -4 0 -8q-3.4 4 0 8M3 11q4 3.4 8 0q-4 -3.4 -8 0M19 11q-4 3.4 -8 0q4 -3.4 8 0"/><path d="M0 0q5 5 0 11M22 0q-5 5 0 11M0 22q5 -5 0 -11M22 22q-5 -5 0 -11" stroke-opacity=".5"/></g>
      <g fill="#ffffff" fill-opacity=".8"><circle cx="11" cy="11" r="1.5"/><circle cx="0" cy="0" r="1.2"/><circle cx="22" cy="0" r="1.2"/><circle cx="0" cy="22" r="1.2"/><circle cx="22" cy="22" r="1.2"/></g>
    </pattern>`

  const FLAPS = {
    top: { w: 236, h: 118, pts: '0,0 236,0 118,118', box: 'left:17.2222%;width:65.5556%;top:33.125%;height:18.4375%', origin: '50% 0', z: 5 },
    bottom: { w: 236, h: 118, pts: '118,0 236,118 0,118', box: 'left:17.2222%;width:65.5556%;top:51.5625%;height:18.4375%', origin: '50% 100%', z: 4 },
    left: { w: 118, h: 236, pts: '0,0 118,118 0,236', box: 'left:17.2222%;width:32.7778%;top:33.125%;height:36.875%', origin: '0 50%', z: 3 },
    right: { w: 118, h: 236, pts: '118,0 0,118 118,236', box: 'left:50%;width:32.7778%;top:33.125%;height:36.875%', origin: '100% 50%', z: 2 },
  }

  const face = (k, inner) => {
    const f = FLAPS[k]
    return `<svg viewBox="0 0 ${f.w} ${f.h}" preserveAspectRatio="none" class="fill" aria-hidden="true">
      <defs>${lace}
        <linearGradient id="vp-ivo${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8dec9"/><stop offset=".6" stop-color="#ded1b8"/><stop offset="1" stop-color="#d2c1a2"/></linearGradient>
        <linearGradient id="vp-liner${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fcf3de"/><stop offset="1" stop-color="#f3e3c2"/></linearGradient></defs>
      <polygon points="${f.pts}" fill="url(#vp-${inner ? 'liner' : 'ivo'}${k})"/>
      ${inner ? '' : `<polygon points="${f.pts}" fill="url(#vp-lace)" opacity=".9"/>`}
      <polygon points="${f.pts}" fill="none" stroke="#c9a24b" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="${f.pts}" fill="none" stroke="#c9a24b" stroke-opacity=".6" stroke-width=".9" stroke-dasharray="3 3" transform="translate(${f.w / 2} ${f.h / 2}) scale(.93) translate(${-f.w / 2} ${-f.h / 2})"/>
    </svg>`
  }

  const flap = (k) => `<div class="vp-fl vp-${k}" style="${FLAPS[k].box};z-index:${FLAPS[k].z};transform-origin:${FLAPS[k].origin}"><div class="vp-face">${face(k, false)}</div><div class="vp-face vp-inn">${face(k, true)}</div></div>`

  const badge = `<svg viewBox="0 0 100 100" aria-hidden="true">
      <defs><radialGradient id="vp-bg1" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fbe9ae"/><stop offset=".5" stop-color="#d4a23c"/><stop offset="1" stop-color="#8a5a18"/></radialGradient></defs>
      ${Array.from({ length: 16 }, (_, i) => `<circle cx="${(50 + Math.cos((i / 16) * 6.2832) * 44).toFixed(1)}" cy="${(50 + Math.sin((i / 16) * 6.2832) * 44).toFixed(1)}" r="6" fill="url(#vp-bg1)"/>`).join('')}
      <circle cx="50" cy="50" r="42" fill="url(#vp-bg1)"/><circle cx="50" cy="50" r="35" fill="none" stroke="#7a4c10" stroke-opacity=".5" stroke-width="1.6"/>
      <circle cx="50" cy="50" r="31" fill="none" stroke="#fff3c4" stroke-opacity=".6" stroke-width="1"/>
      <text x="50" y="62" text-anchor="middle" font-family="'Great Vibes', cursive" font-size="36" fill="#fff0b8" fill-opacity=".8" transform="translate(.8 .8)">K &amp; D</text>
      <text x="50" y="62" text-anchor="middle" font-family="'Great Vibes', cursive" font-size="36" fill="#6a400c">K &amp; D</text>
    </svg>`

  /* ---- the painted scene ----------------------------------------------------------- */
  const flowerDot = (x, y, r, i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${['#f4a6b8', '#f2a33a', '#ffffff', '#e8788f', '#ffd36b'][i % 5]}"/>`

  const mandap = () => {
    const pillars = [112, 140, 220, 248]
      .map((x, i) => {
        const front = i === 0 || i === 3
        const w = front ? 9 : 7
        const top = front ? 290 : 296
        const bot = front ? 382 : 380
        let dots = ''
        for (let y = top + 6, n = 0; y < bot - 4; y += front ? 11 : 10, n++) dots += flowerDot(x + (n % 2 ? 2.5 : -2.5), y, front ? 5 : 4, n + i)
        return `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${bot - top}" fill="#fff3ec" stroke="#e9cdb6" stroke-width=".6"/>${dots}`
      })
      .join('')
    const garlands = [118, 146, 180, 214, 242]
      .map((x, i) => {
        const len = 22 + (i % 2) * 14 + (i === 2 ? 8 : 0)
        let d = ''
        for (let y = 292; y < 292 + len; y += 6) d += flowerDot(x, y, 2.6, i + y)
        return `<path d="M${x} 290V${292 + len}" stroke="#7fa06f" stroke-width=".8"/>${d}`
      })
      .join('')
    const scallops = Array.from({ length: 16 }, (_, i) => `<path d="M${100 + i * 10} 285a5 5 0 0 0 10 0" fill="#fff6e8" stroke="#d9b574" stroke-width=".8"/>`).join('')
    const ring = Array.from({ length: 22 }, (_, i) => flowerDot((180 + Math.cos((i / 22) * 6.2832) * 28).toFixed(1), (338 + Math.sin((i / 22) * 6.2832) * 28).toFixed(1), 3.6, i)).join('')
    return `<g class="vp-mandap">
      <ellipse cx="180" cy="392" rx="96" ry="6" fill="#d9c3a2" opacity=".6"/>
      <rect x="100" y="380" width="160" height="12" fill="#fff8ee" stroke="#d9b574" stroke-width="1"/><rect x="108" y="392" width="144" height="6" fill="#f3e3cc" stroke="#d9b574" stroke-width=".8"/>
      <rect x="128" y="294" width="104" height="86" fill="url(#vp-back)"/><circle cx="180" cy="338" r="26" fill="#fff0e6" opacity=".7"/>${ring}
      <path d="M100 290C96 322 114 350 104 380H122C124 350 112 322 124 290Z" fill="url(#vp-drape)"/><path d="M260 290C264 322 246 350 256 380H238C236 350 248 322 236 290Z" fill="url(#vp-drape)"/>
      <path d="M106 340Q116 336 122 342M254 340Q244 336 238 342" stroke="#d4a23c" stroke-width="2" fill="none"/>
      ${pillars}
      <rect x="98" y="278" width="164" height="12" rx="2" fill="#fff6e8" stroke="#d9b574" stroke-width="1"/>${scallops}
      <path d="M98 280Q180 226 262 280Z" fill="#fffaf0" stroke="#d9b574" stroke-width="1.2"/><path d="M130 276Q180 240 230 276M152 276Q180 252 208 276" fill="none" stroke="#ecd7b4" stroke-width="1"/>
      <path d="M180 240V230" stroke="#d4a23c" stroke-width="1.6"/><circle cx="180" cy="228" r="3" fill="#d4a23c"/>
      ${Array.from({ length: 17 }, (_, i) => flowerDot(100 + i * 10, 282, 3.2, i)).join('')}${garlands}
    </g>`
  }

  const garden = () => {
    let back = ''
    for (let i = 0; i < 17; i++) back += `<circle cx="${i * 24 - 8}" cy="${352 + (i % 3) * 5}" r="${20 + (i % 4) * 4}" fill="${['#b9bf98', '#aeb58c', '#c3c9a3'][i % 3]}"/>`
    let front = ''
    for (let i = 0; i < 16; i++) front += `<circle cx="${i * 26 - 6}" cy="${380 + (i % 3) * 4}" r="${22 + (i % 4) * 4}" fill="${['#8a9a6a', '#79895c', '#97a676', '#6d7d52'][i % 4]}"/>`
    let blossoms = ''
    for (let i = 0; i < 46; i++) blossoms += flowerDot((i * 37 + 9) % 360, 352 + ((i * 53) % 44), 2 + (i % 3) * 0.7, i)
    return `${back}${front}${blossoms}`
  }

  const hw = (y) => 12 + (y - 392) * 0.516
  const path = () => {
    const l = (y) => (180 - hw(y)).toFixed(1)
    const r = (y) => (180 + hw(y)).toFixed(1)
    let petals = ''
    for (let i = 0; i < 34; i++) {
      const y = 400 + ((i * 41) % 236)
      const x = 180 + (((i * 67) % 100) / 100 - 0.5) * 2 * (hw(y) + 8)
      petals += `<ellipse cx="${x.toFixed(1)}" cy="${y}" rx="${2 + (y - 392) / 70}" ry="${1.2 + (y - 392) / 120}" fill="${i % 3 ? '#f4a6b8' : '#ffffff'}" opacity=".9" transform="rotate(${(i * 47) % 180} ${x.toFixed(1)} ${y})"/>`
    }
    let stands = ''
    for (const y of [412, 436, 470, 518, 584]) {
      const s = 0.45 + (y - 392) / 190
      for (const sd of [-1, 1]) {
        const x = 180 + sd * (hw(y) + 22 * s)
        stands += `<g transform="translate(${x.toFixed(1)} ${y}) scale(${s.toFixed(2)})"><rect x="-3" y="-40" width="6" height="40" fill="#e9d9bc" stroke="#cbb289" stroke-width=".6"/><ellipse cx="0" cy="0" rx="9" ry="3" fill="#cbb289"/>${[
          [0, -50, 12],
          [-9, -44, 8],
          [9, -44, 8],
          [-4, -60, 7],
          [5, -58, 7],
        ]
          .map(([cx, cy, r], i) => flowerDot(cx, cy, r, i + (sd > 0 ? 1 : 0)))
          .join('')}</g>`
      }
    }
    return `<polygon points="${l(392)},392 ${r(392)},392 ${r(640)},640 ${l(640)},640" fill="url(#vp-carpet)"/>
      <path d="M${l(392)} 392L${l(640)} 640M${r(392)} 392L${r(640)} 640" stroke="#d4a23c" stroke-width="2.4"/>
      <path d="M${(180 - hw(392) * 0.82).toFixed(1)} 392L${(180 - hw(640) * 0.82).toFixed(1)} 640M${(180 + hw(392) * 0.82).toFixed(1)} 392L${(180 + hw(640) * 0.82).toFixed(1)} 640" stroke="#d4a23c" stroke-opacity=".6" stroke-width=".8" stroke-dasharray="3 3"/>
      ${petals}${stands}`
  }

  const couple = () => `<g class="vp-couple"><g class="vp-bob">
      <!-- the bride (left) -->
      <g transform="translate(-40 0)">
        <g class="vp-skirt"><path d="M-17 -94C-30 -70 -42 -30 -46 0C-20 7 20 7 46 0C42 -30 30 -70 17 -94Z" fill="url(#vp-lehenga)"/>
          <path d="M-45 -8C-20 -2 20 -2 45 -8M-43 -16C-20 -10 20 -10 43 -16" fill="none" stroke="#f1c85a" stroke-width="2.2"/>
          <path d="M-6 -92L-14 0M6 -92L14 0M0 -92V3M-12 -92L-30 -4M12 -92L30 -4" stroke="#f1c85a" stroke-opacity=".55" stroke-width=".9" fill="none"/>
          ${[-30, -16, 0, 16, 30].map((x) => `<circle cx="${x}" cy="-30" r="1.6" fill="#f6d77a"/>`).join('')}</g>
        <path d="M-16 -134C-17 -118 -16 -104 -15 -92H15C16 -104 17 -118 16 -134Z" fill="#c4162f"/>
        <path d="M-9 -132Q0 -118 9 -132L10 -100Q0 -94 -10 -100Z" fill="#e8b390"/><path d="M-8 -100L8 -100" stroke="#f1c85a" stroke-width="1.4"/><path d="M-4 -100l-2 12M4 -100l2 12" stroke="#f1c85a" stroke-width="1"/>
        <path d="M-16 -132L-24 -86L-19 -85L-13 -128ZM16 -132L24 -86L19 -85L13 -128Z" fill="#e8b390"/>
        <circle cx="-22" cy="-84" r="3.4" fill="#e8b390"/><circle cx="22" cy="-84" r="3.4" fill="#e8b390"/>
        <path d="M-25 -88h6M19 -88h6" stroke="#c4162f" stroke-width="2"/><path d="M-25 -86h6M19 -86h6" stroke="#f1c85a" stroke-width="1.4"/>
        <ellipse cx="0" cy="-146" rx="9" ry="10" fill="#e8b390"/>
        <g class="vp-dup"><path d="M0 -168C-16 -166 -22 -150 -20 -128C-22 -104 -26 -70 -30 -34L30 -34C26 -70 22 -104 20 -128C22 -150 16 -166 0 -168Z" fill="#d9425a" opacity=".92"/>
          <path d="M-20 -128C-22 -104 -26 -70 -30 -34M20 -128C22 -104 26 -70 30 -34" fill="none" stroke="#f1c85a" stroke-width="2"/>
          <path d="M0 -168C-16 -166 -22 -150 -20 -128M0 -168C16 -166 22 -150 20 -128" fill="none" stroke="#f1c85a" stroke-width="2"/>
          <path d="M-14 -150C-10 -140 10 -140 14 -150" fill="none" stroke="#f1c85a" stroke-opacity=".7" stroke-width="1"/></g>
        <circle cx="-9" cy="-142" r="2.2" fill="#f1c85a"/><circle cx="9" cy="-142" r="2.2" fill="#f1c85a"/>
        <ellipse cx="0" cy="-158" rx="7" ry="6" fill="#1b1013"/><ellipse cx="0" cy="-154" rx="4" ry="4" fill="#fff" opacity=".85"/>
      </g>
      <!-- the groom (right) -->
      <g transform="translate(0 0)">
        <rect x="-10" y="-52" width="8.5" height="50" rx="3" fill="#f3e6cf"/><rect x="1.5" y="-52" width="8.5" height="50" rx="3" fill="#ead9bd"/>
        <path d="M-12 -2q-1 5 4 5h6q3 0 3 -5ZM1 -2q-1 5 4 5h6q3 0 3 -5Z" fill="#b98a46"/>
        <path d="M-22 -142Q-24 -100 -20 -54H20Q24 -100 22 -142Z" fill="url(#vp-sherwani)"/>
        <path d="M0 -142V-54" stroke="#cdb48a" stroke-width="1"/><rect x="-20" y="-60" width="40" height="6" fill="#d4a23c"/><path d="M-20 -58h40" stroke="#fff0b8" stroke-width=".8" stroke-dasharray="2 2"/>
        ${[-120, -104, -88, -72].map((y) => `<circle cx="0" cy="${y}" r="1.6" fill="#d4a23c"/>`).join('')}
        <path d="M-22 -140L-28 -92L-16 -92L-12 -140Z" fill="#8a1f33"/><path d="M-28 -92h12" stroke="#f1c85a" stroke-width="2"/>
        <path d="M22 -140L25 -88L18 -88L16 -140Z" fill="#f3e6cf"/><rect x="17" y="-90" width="8" height="4" fill="#d4a23c"/>
        <path d="M-22 -138L-28 -86L-21 -85L-14 -134Z" fill="#f3e6cf"/><circle cx="-23" cy="-84" r="3.4" fill="#e8b390"/><circle cx="22" cy="-84" r="3.4" fill="#e8b390"/>
        <rect x="-4" y="-152" width="8" height="12" fill="#e8b390"/>
        <ellipse cx="0" cy="-160" rx="11" ry="12" fill="#1b1013"/>
        <path d="M-16 -162C-16 -182 16 -182 16 -162C16 -154 12 -150 0 -150C-12 -150 -16 -154 -16 -162Z" fill="url(#vp-safa)"/>
        <path d="M-14 -166Q0 -176 14 -166M-15 -160Q0 -170 15 -160M-13 -154Q0 -162 13 -154" fill="none" stroke="#fff0b8" stroke-opacity=".8" stroke-width="1.1"/>
        <path d="M6 -150C14 -146 18 -138 14 -128C10 -134 6 -140 2 -144Z" fill="#e8b84a"/>
      </g>
    </g></g>`

  const sceneSvg = `<svg class="fill" viewBox="0 0 360 640" aria-hidden="true">
      <defs>
        <linearGradient id="vp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bda17e"/><stop offset=".4" stop-color="#cdb594"/><stop offset=".62" stop-color="#dac7a8"/></linearGradient>
        <linearGradient id="vp-lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9ae82"/><stop offset="1" stop-color="#8a9468"/></linearGradient>
        <linearGradient id="vp-carpet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff9ee"/><stop offset="1" stop-color="#f2e1c6"/></linearGradient>
        <linearGradient id="vp-drape" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7d9de"/><stop offset=".5" stop-color="#fff6f0"/><stop offset="1" stop-color="#f3c9d2"/></linearGradient>
        <linearGradient id="vp-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde3e6"/><stop offset="1" stop-color="#fff4ea"/></linearGradient>
        <linearGradient id="vp-lehenga" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d81f3a"/><stop offset=".6" stop-color="#b3112b"/><stop offset="1" stop-color="#8a0d22"/></linearGradient>
        <linearGradient id="vp-sherwani" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fbf1de"/><stop offset="1" stop-color="#e8d6b4"/></linearGradient>
        <linearGradient id="vp-safa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6cf5e"/><stop offset="1" stop-color="#d9962c"/></linearGradient>
        <radialGradient id="vp-sunhalo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff3c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff3c8" stop-opacity="0"/></radialGradient>
        <filter id="vp-wash"><feGaussianBlur stdDeviation="14"/></filter>
      </defs>
      <rect width="360" height="400" fill="url(#vp-sky)"/>
      <ellipse cx="60" cy="130" rx="90" ry="40" fill="#f9c8cd" opacity=".55" filter="url(#vp-wash)"/><ellipse cx="300" cy="190" rx="90" ry="34" fill="#fbd9a8" opacity=".6" filter="url(#vp-wash)"/><ellipse cx="190" cy="80" rx="120" ry="30" fill="#f3d2e6" opacity=".5" filter="url(#vp-wash)"/>
      <circle cx="180" cy="320" r="170" fill="url(#vp-sunhalo)"/>
      ${garden()}
      <rect y="392" width="360" height="248" fill="url(#vp-lawn)"/>
      ${mandap()}
      ${path()}
      ${couple()}
      <g>${[
        [18, 628, 30],
        [52, 636, 22],
        [342, 630, 30],
        [306, 640, 22],
        [28, 600, 16],
        [334, 604, 16],
      ]
        .map(([x, y, r], i) => flowerDot(x, y, r, i) + `<circle cx="${x}" cy="${y}" r="${r * 0.38}" fill="#fff" opacity=".5"/>`)
        .join('')}${[
        [6, 606],
        [48, 618],
        [354, 612],
        [320, 626],
      ]
        .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="6" fill="#5f8f5a" transform="rotate(${x < 180 ? -28 : 28} ${x} ${y})"/>`)
        .join('')}</g>
    </svg>`

  const petals = Array.from({ length: 16 }, (_, i) => `<i class="vpp" style="left:${4 + ((i * 53) % 92)}%;--d:${(i % 6) * 0.7}s;--t:${6 + (i % 5) * 0.9}s;--r:${(i * 41) % 360}deg;--w:${(i % 2 ? 1 : -1) * (5 + (i % 4) * 3)}"></i>`).join('')

  const html = `
    <div class="vp-bg"></div>
    <div class="vp-scene">${sceneSvg}</div>
    <div class="vp-petals" aria-hidden="true">${petals}</div>
    <div class="vp-env">
      ${flap('right')}${flap('left')}${flap('bottom')}${flap('top')}
      <div class="vp-badge">${badge}</div>
    </div>
    <div class="vp-glow"></div>`

  return { html, ms: 7000 }
})()

FilmKit.start({ opener: FilmOpener, families: 'plain', lights: null, note: null, shower: null, layout: 'polaroid', celTitle: 'Save these days' })

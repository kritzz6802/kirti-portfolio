/* =============================================================================
   Scene art — one illustrated backdrop per function, drawn as SVG.
   Every backdrop is 360 x 640 (plus 40 spare on each side for tall phones) and has
   Kirti and Dharmil in it, dressed for the function:

     garden()      the palace garden: hills, domes, fountain, peacock   (prologue, names)
     swing()       the floral arch with the couple on a swing           (opening)
     engagement()  the couple exchanging rings in a festive garden
     venue()       the wedding car driving up to the venue
     mandap()      the couple at the mandap, at dawn
     haldi()       the couple in yellow by the pool
     sangeet()     the couple dancing under disco balls
     wedding()     the couple at the sacred fire in front of the palace (art.js)
   ========================================================================== */

'use strict'

const Scenes = (() => {
  const { rng, f, vine, tree, leafFan, palace } = Art
  const VB = '-40 0 440 640'
  const svg = (cls, inner) => `<svg class="art ${cls}" viewBox="${VB}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${inner}</svg>`
  const PINKS = ['#f2a7c3', '#f8c9d8', '#fff1f4', '#e46a95']

  /* ---------------------------------------------------------------- small shared pieces */
  function dome(cx, base, w, h) {
    const l = cx - w / 2
    const r = cx + w / 2
    const drum = base - h * 0.36
    return `<g>
      <rect x="${f(l + 3)}" y="${f(drum)}" width="${f(w - 6)}" height="${f(h * 0.36)}" fill="url(#gDome)"/>
      ${[0.2, 0.5, 0.8].map((k) => `<path d="M${f(l + w * k - 5)} ${f(base)} V${f(base - h * 0.18)} A5 5 0 0 1 ${f(l + w * k + 5)} ${f(base - h * 0.18)} V${f(base)}Z" fill="#c99a6e" opacity=".55"/>`).join('')}
      <path d="M${f(l)} ${f(drum)} C${f(l - w * 0.05)} ${f(base - h * 0.74)} ${f(cx - w * 0.16)} ${f(base - h * 0.8)} ${f(cx)} ${f(base - h)} C${f(cx + w * 0.16)} ${f(base - h * 0.8)} ${f(r + w * 0.05)} ${f(base - h * 0.74)} ${f(r)} ${f(drum)}Z" fill="url(#gDome)" stroke="#cf9f72" stroke-width=".9"/>
      <path d="M${f(l + w * 0.14)} ${f(drum - 2)} C${f(l + w * 0.1)} ${f(base - h * 0.7)} ${f(cx - w * 0.1)} ${f(base - h * 0.8)} ${f(cx - 1)} ${f(base - h * 0.96)}" stroke="#fff3df" stroke-width="2.4" fill="none" opacity=".55"/>
      <rect x="${f(cx - 1)}" y="${f(base - h - 12)}" width="2" height="12" fill="#c68f46"/><circle cx="${f(cx)}" cy="${f(base - h - 13)}" r="2.4" fill="#d9a940"/>
      <rect x="${f(l - 2)}" y="${f(drum - 3)}" width="${f(w + 4)}" height="4" fill="#d9ad82"/>
    </g>`
  }

  function rose(x, y, s, c1, c2) {
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><circle r="7" fill="${c1}"/><circle r="4.8" fill="${c2}"/><path d="M-3 0 C-3 -4 3 -4 3 0 C3 3 -2 3 -2 0" stroke="${c1}" stroke-width="1" fill="none"/><circle cx="-2" cy="-2.4" r="1.6" fill="#fff" opacity=".35"/></g>`
  }

  function sunflower(x, y, r, seed = 1) {
    const rn = rng(seed)
    const petals = Array.from({ length: 14 }, (_, i) => `<ellipse cx="0" cy="${f(-r * 0.78)}" rx="${f(r * 0.2)}" ry="${f(r * 0.42)}" fill="${i % 2 ? '#f6b800' : '#ffc82e'}" transform="rotate(${i * (360 / 14) + rn() * 6})"/>`).join('')
    return `<g transform="translate(${f(x)} ${f(y)})"><path d="M0 0 V${f(r * 2.6)}" stroke="#3f7a2e" stroke-width="3"/>${petals}<circle r="${f(r * 0.46)}" fill="#5b3a18"/><circle r="${f(r * 0.3)}" fill="#7a4d1f"/></g>`
  }

  const pine = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><rect x="-2" y="0" width="4" height="12" fill="#5a3d28"/>
    <path d="M0 -62 L16 -34 H7 L22 -8 H-22 L-7 -34 H-16Z" fill="#2f6b3a"/><path d="M0 -62 L16 -34 H7 L22 -8 H4 L0 -40Z" fill="#265c31"/><path d="M0 -44 L12 -22 H-12Z" fill="#3c7d46" opacity=".7"/></g>`

  function bulbRow(pts, seed = 3, r = 1.9) {
    const rn = rng(seed)
    return pts.map(([x, y]) => `<g class="bulb" style="animation-delay:${f(rn() * 3)}s"><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 2.6)}" fill="#ffe9a8" opacity=".3"/><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#fffbe6"/></g>`).join('')
  }

  const quad = (a, c, b, k) => {
    const t = k
    const u = 1 - t
    return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]
  }
  const swag = (a, c, b, n) => Array.from({ length: n }, (_, i) => quad(a, c, b, (i + 1) / (n + 1)))

  /* ---------------------------------------------------------------- the palace garden */
  function garden() {
    const rn = rng(21)
    const roses = Array.from({ length: 26 }, (_, i) => {
      const x = -34 + i * 17.6 + rn() * 8
      const y = 616 + rn() * 26
      return rose(x, y, 0.8 + rn() * 0.7, ['#f08aa8', '#f4a3bb', '#e86f93'][i % 3], ['#fbd0da', '#fde1e8', '#f7b4c6'][i % 3])
    }).join('')
    const leaves = Array.from({ length: 22 }, (_, i) => `<ellipse cx="${f(-30 + i * 20 + rn() * 8)}" cy="${f(620 + rn() * 20)}" rx="9" ry="4" fill="${['#4f9a4a', '#6aaa55', '#3f8a44'][i % 3]}" transform="rotate(${f(rn() * 60 - 30)} ${f(-30 + i * 20)} 630)"/>`).join('')
    const twig = (x0, side) => {
      let out = `<path d="M${x0} 330 C${x0 + side * 14} 372 ${x0 + side * 4} 410 ${x0 + side * 22} 470" stroke="#8d7b66" stroke-width="2" fill="none"/>`
      for (let i = 0; i < 9; i++) {
        const y = 346 + i * 14
        const x = x0 + side * (i % 2 ? 10 : 2) + side * i * 1.2
        out += `<ellipse cx="${f(x + side * 6)}" cy="${f(y)}" rx="7" ry="2.8" fill="${['#9fc48a', '#7fae6c'][i % 2]}" transform="rotate(${side * (i % 2 ? -34 : 24)} ${f(x)} ${f(y)})"/>`
        if (i % 3 === 1) out += `<circle cx="${f(x + side * 9)}" cy="${f(y - 4)}" r="3" fill="#f4a7be"/>`
      }
      return out
    }
    const strand = (x, len, c) => `<path d="M${x} -4 V${len}" stroke="#d9b45a" stroke-width="1.2" stroke-dasharray="1.5 3.4" stroke-linecap="round"/><ellipse cx="${x}" cy="${len + 7}" rx="3.6" ry="6" fill="${c}"/><path d="M${x} ${len + 1} v-3" stroke="#3f8a4b" stroke-width="2"/>`
    const water = (d, dl) => `<path class="drip" d="${d}" stroke="#d6f1ee" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-dasharray="3 9" style="animation-delay:${dl}s"/>`
    return svg(
      'garden',
      `
      <path d="M-40 520 L10 484 L64 452 L120 414 L184 388 L242 418 L300 448 L352 470 L400 462 V660H-40Z" fill="url(#gMtn)"/>
      <path d="M-40 540 L30 506 L96 470 L150 446 L200 440 L260 462 L330 488 L400 480 V660H-40Z" fill="url(#gMtnB)" opacity=".85"/>
      <path d="M120 414 L150 446 L110 470Z M184 388 L200 440 L160 430Z M242 418 L260 462 L226 446Z" fill="#fff" opacity=".28"/>
      <path d="M-40 590 C40 552 120 566 190 560 C260 554 330 566 400 556 V660H-40Z" fill="url(#gGrassP)"/>
      ${dome(24, 582, 78, 128)}${dome(92, 588, 54, 88)}
      <rect x="-40" y="552" width="150" height="40" fill="#f0cfa6"/>
      ${[-24, 4, 32, 60, 88].map((x) => `<path d="M${x} 590 V570 A9 9 0 0 1 ${x + 18} 570 V590Z" fill="#c99a6e" opacity=".5"/>`).join('')}
      ${tree(356, 572, 0.7)}${leafFan(330, 596, 0.7, -1)}${leafFan(52, 600, 0.8)}${leafFan(70, 602, 0.6, -1)}
      <!-- fountain -->
      <ellipse cx="180" cy="612" rx="136" ry="30" fill="#e8c79a"/><ellipse cx="180" cy="610" rx="136" ry="30" fill="none" stroke="#c99b64" stroke-width="2"/>
      <ellipse cx="180" cy="608" rx="122" ry="25" fill="url(#gWater)"/>
      <path d="M70 608 C100 602 130 614 170 608 M190 612 C230 606 270 614 300 606" stroke="#e8f8f4" stroke-width="1.2" fill="none" opacity=".6" class="ripple"/>
      <ellipse cx="120" cy="612" rx="9" ry="3.4" fill="#6aaa55"/><circle cx="120" cy="610" r="2.4" fill="#f6b3c8"/><ellipse cx="248" cy="606" rx="8" ry="3" fill="#6aaa55"/>
      <rect x="170" y="540" width="20" height="66" fill="#e4bf8c"/><rect x="166" y="582" width="28" height="9" rx="3" fill="#d6ad78"/>
      <ellipse cx="180" cy="566" rx="46" ry="11" fill="#e8c79a"/><ellipse cx="180" cy="564" rx="40" ry="8" fill="url(#gWater)"/>
      <ellipse cx="180" cy="538" rx="26" ry="7" fill="#e8c79a"/><ellipse cx="180" cy="537" rx="21" ry="5" fill="url(#gWater)"/>
      <rect x="177" y="508" width="6" height="30" fill="#e4bf8c"/><circle cx="180" cy="505" r="5" fill="#d9a940"/><path d="M180 498 V490" stroke="#d9a940" stroke-width="2"/>
      ${water('M180 506 C160 506 142 520 134 556', 0)}${water('M180 506 C200 506 218 520 226 556', 0.6)}${water('M180 535 C150 538 124 556 118 588', 0.3)}${water('M180 535 C210 538 236 556 242 588', 0.9)}
      <g transform="translate(270 604) scale(1.12)">${People.peacock(6)}</g>
      <g>${leaves}${roses}</g>
      <g>${twig(8, 1)}${twig(352, -1)}</g>
      ${strand(14, 60, '#e8579a')}${strand(26, 84, '#f4a3bb')}${strand(334, 84, '#f4a3bb')}${strand(346, 60, '#e8579a')}`,
    )
  }

  /* ---------------------------------------------------------------- the opening: floral arch with the couple on a swing */
  function swing() {
    const skyline = `<g opacity=".9">
      <path d="M70 262 V190 H88 V170 H100 V190 H116 V236 H132 V206 H150 V262Z" fill="#b9cddf"/>
      <path d="M150 262 V176 H168 V150 C168 134 192 134 192 150 V176 H210 V262Z" fill="#a9c0d6"/>
      <path d="M210 262 V200 H228 V182 H240 V200 H262 V226 H280 V196 H296 V262Z" fill="#b9cddf"/>
      <path d="M176 134 C176 120 184 118 184 106 C184 118 192 120 192 134Z" fill="#9fb8d0"/><rect x="183" y="96" width="2" height="12" fill="#9fb8d0"/>
      ${[[96, 214], [120, 220], [158, 196], [200, 196], [236, 214], [268, 212]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="9" fill="#e8f1fa"/>`).join('')}
    </g>`
    const rope = (x) => `<path d="M${x} 80 V268" stroke="#6b4a30" stroke-width="2.6"/><path d="M${x} 90 V268" stroke="#8a6340" stroke-width="1" stroke-dasharray="3 3"/>${[110, 150, 190, 230].map((y, i) => `<ellipse cx="${x + (i % 2 ? 4 : -4)}" cy="${y}" rx="5.4" ry="2.4" fill="#5b9a52" transform="rotate(${i % 2 ? 30 : -30} ${x} ${y})"/>`).join('')}`
    const stem = (d) => `<path d="${d}" stroke="#3e6b3a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#5e9150" stroke-width="2" fill="none" stroke-linecap="round" transform="translate(-1 -1)"/>`
    const pts = [
      'M64 104 C130 66 230 66 296 104',
      'M64 104 C50 170 74 238 60 322',
      'M296 104 C310 170 286 238 300 322',
    ]
    return svg(
      'swing',
      `
      ${skyline}${pine(84, 296, 1.2)}${pine(104, 304, 0.95)}${pine(278, 298, 1.2)}${pine(258, 304, 0.95)}
      ${pts.map(stem).join('')}
      ${vine([[64, 104], [130, 66], [230, 66], [296, 104]], 3, { n: 16, flowers: PINKS, size: 1.25 })}
      ${vine([[64, 104], [50, 170], [74, 238], [60, 322]], 5, { n: 12, flowers: PINKS, size: 1.1 })}
      ${vine([[296, 104], [310, 170], [286, 238], [300, 322]], 8, { n: 12, flowers: PINKS, size: 1.1 })}
      <g class="swing__g">
        ${rope(118)}${rope(242)}
        <text x="160" y="172" text-anchor="middle" font-family="'Great Vibes', cursive" font-size="76" fill="#b9a2e6" opacity=".85">K</text>
        <text x="204" y="184" text-anchor="middle" font-family="'Great Vibes', cursive" font-size="70" fill="#7cc6d0" opacity=".8">D</text>
        <rect x="96" y="266" width="168" height="10" rx="5" fill="#7a4e2c"/><rect x="96" y="266" width="168" height="3.4" rx="2" fill="#a97a4a"/>
        <g transform="translate(180 266) scale(.9)">${People.seated({ pose: 'lap', bride: { skirt: '#f6d96e', skirt2: '#e2b13f', choli: '#efc43c', dup: '#fff3b8' }, groom: { kurta: '#f8f1dc', jacket: '#f2c94a', pants: '#f7f2e4' } })}</g>
      </g>`,
    )
  }

  /* ---------------------------------------------------------------- engagement */
  function engagement() {
    const rn = rng(8)
    const cols = ['#c9304f', '#e8873a', '#2a4a8a', '#e6c64a', '#8a2a6a', '#d94f7a', '#2f8f6a']
    let drapes = ''
    for (let i = 0; i < 17; i++) {
      const x = -40 + i * 26.5
      const h = 20 + rn() * 34
      const c = cols[i % cols.length]
      drapes += `<g class="sway" style="transform-origin:${f(x)}px 0;animation-delay:${f(rn() * 3)}s"><path d="M${f(x)} -4 H${f(x + 24)} L${f(x + 20)} ${f(h)} L${f(x + 12)} ${f(h + 10)} L${f(x + 4)} ${f(h)}Z" fill="${c}"/><path d="M${f(x + 12)} -4 V${f(h + 4)}" stroke="#ffffff55" stroke-width="1"/><path d="M${f(x + 4)} ${f(h)} l-1 9 M${f(x + 12)} ${f(h + 10)} l0 8 M${f(x + 20)} ${f(h)} l1 9" stroke="#f2c14e" stroke-width="1.6"/></g>`
    }
    const lights = bulbRow([...swag([-40, 52], [60, 84], [160, 50], 9), ...swag([160, 50], [270, 86], [400, 52], 10)], 5)
    const blossoms = Array.from({ length: 16 }, (_, i) => {
      const x = 262 + rn() * 130
      const y = 306 + rn() * 150
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(0.8 + rn() * 0.6)}) rotate(${f(rn() * 70)})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-4" rx="2.8" ry="4.6" fill="#fffaf0" transform="rotate(${a})"/>`).join('')}<circle r="1.8" fill="#f3c746"/></g>`
    }).join('')
    const leaf = Array.from({ length: 22 }, (_, i) => `<ellipse cx="${f(250 + rn() * 150)}" cy="${f(300 + rn() * 170)}" rx="${f(12 + rn() * 8)}" ry="${f(5 + rn() * 3)}" fill="${['#3f6e34', '#4f8441', '#2f5a2c', '#5f9650'][i % 4]}" transform="rotate(${f(rn() * 180)} ${f(250 + rn() * 150)} 380)"/>`).join('')
    return svg(
      'engage',
      `
      <g class="canopy">${drapes}${lights}</g>
      <!-- gazebo -->
      <g transform="translate(0 0)"><path d="M-40 470 C-40 440 40 440 40 470Z" fill="#f4f2ec"/><path d="M-12 470 C-12 452 14 452 14 470Z" fill="#fff"/>
        ${[-30, -4, 22].map((x) => `<rect x="${x}" y="470" width="8" height="92" fill="#f6f4ee" stroke="#d9d4c6" stroke-width=".8"/>`).join('')}<rect x="-40" y="466" width="90" height="8" fill="#ebe7da"/></g>
      <!-- tents -->
      <path d="M232 540 V478 C250 462 300 462 322 478 V540Z" fill="#e0662a"/><path d="M300 540 V480 C318 470 366 470 400 484 V540Z" fill="#7a3a8e"/><path d="M232 486 C262 470 300 470 322 486" stroke="#f2c14e" stroke-width="3" fill="none"/>
      <path d="M232 540 L240 478 M250 540 L256 470 M268 540 L272 468" stroke="#00000022" stroke-width="2"/>
      <rect x="-40" y="528" width="440" height="140" fill="url(#gGrass)"/>
      <path d="M-40 560 C60 540 160 556 260 548 C320 544 370 552 400 548 V660H-40Z" fill="#9ccf5c" opacity=".7"/>
      <!-- yellow mats and cushions -->
      <path d="M232 560 L330 560 L372 612 L196 612Z" fill="#f2c23a"/><path d="M252 580 L336 580 L372 624 L222 624Z" fill="#f5cc4a"/>
      ${[[262, 572], [300, 574], [340, 584]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="24" height="12" rx="4" fill="${['#e8873a', '#d94f7a', '#2f8f6a'][i]}"/>`).join('')}
      <ellipse cx="150" cy="606" rx="130" ry="26" fill="#e8873a"/><ellipse cx="150" cy="606" rx="116" ry="21" fill="#f08a3c" stroke="#f2c14e" stroke-width="2" stroke-dasharray="6 4"/>
      <!-- flowers -->
      ${Array.from({ length: 12 }, (_, i) => rose(-30 + i * 14, 560 + (i % 3) * 10, 0.8, ['#e8579a', '#f08a3c', '#f2c14e'][i % 3], ['#fbc3d9', '#ffd9a8', '#fff0b0'][i % 3])).join('')}
      <!-- the bench and the couple -->
      <g transform="translate(0 -46)"><path d="M62 520 C62 470 86 460 120 460 H182 C220 460 240 470 240 520Z" fill="#6b3a24"/><path d="M72 516 C72 480 92 472 122 472 H180 C212 472 230 480 230 516Z" fill="#b24a5c"/>
      <path d="M72 500 H230" stroke="#f2c14e" stroke-width="2" stroke-dasharray="5 3"/>
      ${[92, 118, 144, 170, 196, 218].map((x, i) => `<circle cx="${x}" cy="${476 + (i % 2) * 5}" r="${6 - (i % 2)}" fill="${['#f08a3c', '#f2c14e', '#fff0f0'][i % 3]}"/>`).join('')}
      <rect x="54" y="574" width="198" height="14" rx="5" fill="#6b3a24"/><rect x="60" y="566" width="186" height="12" rx="5" fill="#b24a5c"/>
      <g class="ct" transform="translate(150 568) scale(1.06)">${People.seated({ pose: 'ring', bride: { skirt: '#d63a78', skirt2: '#e4b64f', choli: '#a81c52', dup: '#f9b3cd', trim: '#e4b64f' }, groom: { kurta: '#f6ecd4', jacket: '#7a1d3c', pants: '#f4efe0' } })}</g>
      <rect x="54" y="586" width="198" height="8" fill="#5a2f1c"/></g>
      <!-- tree (the branch that sweeps in) -->
      <g class="branch"><path d="M400 280 C350 300 330 340 340 420 C346 470 330 520 346 580" stroke="#5a4630" stroke-width="9" fill="none"/>${leaf}${blossoms}
        ${[0, 1, 2, 3, 4].map((i) => `<path d="M${320 + i * 14} 340 V${400 + i * 10}" stroke="#f4f2e8" stroke-width="2" stroke-dasharray="2 3"/>`).join('')}</g>`,
    )
  }

  /* ---------------------------------------------------------------- the drive to the venue */
  function venue() {
    const rn = rng(12)
    // pots along the road, getting bigger towards us
    let pots = ''
    for (let i = 0; i < 7; i++) {
      const t = (i + 1) / 7
      const y = 480 + Math.pow(t, 1.5) * 150
      const off = 12 + t * t * 190
      const s = 0.35 + t * 1.1
      for (const side of [-1, 1]) {
        const x = 180 + side * (off + 14 * s)
        pots += `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><path d="M-6 0 L-4 10 H4 L6 0Z" fill="#f4f1ea" stroke="#cfc8b8" stroke-width=".6"/><circle cx="0" cy="-5" r="7" fill="#4f9a4a"/><circle cx="-3" cy="-8" r="3.4" fill="#79b865"/><circle cx="4" cy="-3" r="2" fill="#f4a3bb"/></g>`
      }
    }
    const clouds = [[40, 150, 1], [300, 120, 0.8], [180, 220, 0.7]].map(([x, y, s]) => `<g class="cloudy" transform="translate(${x} ${y}) scale(${s})" opacity=".8"><ellipse cx="0" cy="0" rx="46" ry="12" fill="#fff"/><ellipse cx="-18" cy="-8" rx="22" ry="12" fill="#fff"/><ellipse cx="14" cy="-10" rx="26" ry="14" fill="#fff"/></g>`).join('')
    const berries = vine([[-30, 8], [40, 46], [120, 6], [190, 30]], 31, { n: 13, flowers: ['#d63a4a', '#f3a8b8', '#fff'], size: 1.2 }) + vine([[400, 8], [330, 46], [250, 6], [180, 30]], 37, { n: 13, flowers: ['#d63a4a', '#f3a8b8', '#fff'], size: 1.2 })
    const hang = Array.from({ length: 12 }, (_, i) => `<path d="M${f(-30 + i * 38)} 20 V${f(30 + rn() * 26)}" stroke="#4f8a3f" stroke-width="1.2"/><circle cx="${f(-30 + i * 38)}" cy="${f(34 + rn() * 28)}" r="3.2" fill="#d63a4a"/>`).join('')
    return svg(
      'venue',
      `
      ${clouds}
      <path d="M-40 466 C60 450 120 458 180 452 C250 446 320 456 400 448 V560H-40Z" fill="#9fb98a" opacity=".6"/>
      <g transform="translate(180 470) scale(1.16) translate(-180 -470)">${palace()}</g>
      ${tree(14, 470, 1.3)}${tree(350, 474, 1.25)}${tree(-24, 480, 1.05)}${tree(392, 484, 1.05)}
      <rect x="-40" y="470" width="440" height="200" fill="url(#gGrass)"/>
      <path d="M-40 470 C60 480 120 478 180 472 C250 478 320 480 400 470 V500H-40Z" fill="#6aa94f" opacity=".6"/>
      <path d="M172 472 H188 L420 660 H-60Z" fill="url(#gRoad)"/>
      <path d="M172 472 L-60 660 M188 472 L420 660" stroke="#f3efe2" stroke-width="2.4" opacity=".85"/>
      <path d="M180 474 V660" stroke="#f5d65a" stroke-width="2.4" stroke-dasharray="10 14" opacity=".8"/>
      ${pots}
      <g transform="translate(34 590) scale(.74)">${People.peacock(9)}</g>
      <g transform="translate(346 548) scale(-.62 .62)">${People.peacock(15)}</g>
      <g class="hang">${berries}${hang}</g>
      <g class="drive"><g transform="translate(180 612) scale(1.18)">${People.car()}</g></g>`,
    )
  }

  /* ---------------------------------------------------------------- mandap, dawn */
  function mandap() {
    const rn = rng(16)
    const marigolds = (x, y0, y1, seed) => {
      const r = rng(seed)
      let out = ''
      for (let y = y0; y < y1; y += 7) out += `<circle cx="${f(x + Math.sin(y / 9) * 7 + (r() - 0.5) * 3)}" cy="${f(y)}" r="${f(4.2 + r() * 1.6)}" fill="${r() < 0.5 ? '#ffb52e' : '#f58a12'}"/>`
      return out
    }
    const pillar = (x) => `<rect x="${x}" y="96" width="30" height="470" fill="#f4dcb0"/><rect x="${x + 4}" y="96" width="6" height="470" fill="#fff3d8" opacity=".6"/><rect x="${x}" y="96" width="30" height="470" fill="url(#pJaali)" opacity=".1"/>
      <rect x="${x - 6}" y="86" width="42" height="14" fill="#d9a940"/><rect x="${x - 4}" y="556" width="38" height="14" fill="#d9a940"/>${marigolds(x + 15, 110, 556, x)}`
    const fringe = Array.from({ length: 22 }, (_, i) => `<path d="M${f(-40 + i * 20)} 100 V${f(122 + rn() * 14)}" stroke="#ffb52e" stroke-width="3" stroke-dasharray="1 4.6" stroke-linecap="round"/>`).join('')
    const scallops = Array.from({ length: 22 }, (_, i) => `<path d="M${-40 + i * 20} 92 q10 24 20 0" fill="#b3122e" stroke="#e4b64f" stroke-width="2"/>`).join('')
    const swags = [[30, 130, 180, 176, 150], [180, 176, 330, 130, 0]]
    const swagPath = (a, c, b) => `<path d="M${a} Q${c} ${b}" stroke="#ffb52e" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="1 5.6"/>`
    return svg(
      'mandap',
      `
      <circle cx="180" cy="210" r="190" fill="url(#gSun)"/>
      <path d="M-40 340 C40 310 110 322 180 316 C250 310 320 322 400 312 V470H-40Z" fill="#e7b88a" opacity=".55"/>
      <rect x="-40" y="96" width="440" height="400" fill="#f9ead2" opacity=".72"/><rect x="-40" y="96" width="440" height="400" fill="url(#pJaali)" opacity=".1"/>
      ${swagPath('44 124', '112 196', '180 156')}${swagPath('180 156', '248 196', '316 124')}
      ${pillar(18)}${pillar(312)}
      <g class="valance"><rect x="-40" y="62" width="440" height="32" fill="#b3122e"/>${scallops}<rect x="-40" y="62" width="440" height="6" fill="#e4b64f"/>${fringe}</g>
      <path d="M180 94 V128" stroke="#c4a35a" stroke-width="1.6"/><path d="M168 130 H192 L186 152 H174Z" fill="url(#gGold)"/><ellipse class="candle" cx="180" cy="126" rx="4" ry="6" fill="#ffd36b"/><circle cx="180" cy="130" r="18" fill="url(#gWarm)"/>
      <rect x="-40" y="468" width="440" height="200" fill="#e9c9a2"/><rect x="-40" y="468" width="440" height="8" fill="#d6ad78"/>
      <ellipse cx="180" cy="580" rx="168" ry="44" fill="#f7e4c4"/>
      ${[160, 134, 108, 82].map((rx, i) => `<ellipse cx="180" cy="${580 - 0}" rx="${rx}" ry="${f(rx * 0.26)}" fill="none" stroke="${['#e8579a', '#f2c14e', '#3f8a4b', '#c4182e'][i]}" stroke-width="5" stroke-dasharray="${[1, 7, 10, 3][i]} ${[7, 4, 4, 6][i]}" stroke-linecap="round"/>`).join('')}
      <rect x="64" y="540" width="232" height="22" rx="6" fill="#8f1426"/><rect x="64" y="540" width="232" height="6" rx="3" fill="#c4182e"/><path d="M70 556 H290" stroke="#e4b64f" stroke-width="2" stroke-dasharray="6 4"/>
      <g class="ct" transform="translate(180 540) scale(1.02)">${People.seated({ pose: 'namaste', turbanOn: true, bride: { skirt: '#c4182e', skirt2: '#e4b64f', choli: '#a9132b', dup: '#c4182e', trim: '#e4b64f' }, groom: { kurta: '#efe6cc', jacket: '#efe6cc', pants: '#efe6cc', turban: '#e8a33a' } })}</g>
      <!-- the sacred fire and the kalash -->
      <g transform="translate(318 604)"><polygon points="-26,0 26,0 32,8 -32,8" fill="#a85d34"/><rect x="-32" y="8" width="64" height="12" fill="#7a3f22"/><rect x="-14" y="-6" width="28" height="7" rx="2" fill="#4b2a16"/>
        <circle cx="0" cy="-22" r="30" fill="url(#gGlow)" class="fire__glow"/>
        <g class="flame" transform="translate(0 -4) scale(.62)"><path class="flame__a" d="M0 -9 C-17 -12 -20 -32 -10 -44 C-8 -34 -4 -32 -2 -40 C-1 -52 7 -58 4 -68 C16 -56 20 -42 18 -28 C17 -18 10 -10 0 -9Z" fill="#e8470f"/><path class="flame__b" d="M0 -9 C-11 -11 -13 -26 -6 -36 C-4 -28 -1 -27 0 -33 C2 -42 8 -46 7 -54 C14 -44 15 -32 13 -24 C12 -16 8 -10 0 -9Z" fill="url(#gFlame)"/><path class="flame__c" d="M0 -9 C-6 -10 -7 -20 -3 -26 C-1 -22 1 -22 2 -28 C6 -22 7 -14 4 -11 C3 -9.5 1 -9 0 -9Z" fill="#fff6c0"/></g></g>
      ${[[44, 598], [76, 610]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-9 -16 C-11 -6 -9 2 0 2 C9 2 11 -6 9 -16Z" fill="url(#gGold)"/><ellipse cx="0" cy="-16" rx="9" ry="2.6" fill="#a97a22"/><ellipse cx="0" cy="-22" rx="6.4" ry="7" fill="#7a3f22"/><path d="M-8 -20 L-15 -30 M8 -20 L15 -30 M0 -28 V-38" stroke="#3f8a4b" stroke-width="3.4" stroke-linecap="round"/></g>`).join('')}`,
    )
  }

  /* ---------------------------------------------------------------- haldi, by the pool */
  function haldi() {
    const rn = rng(14)
    const willow = Array.from({ length: 24 }, (_, i) => {
      const x = 40 + i * 16 + rn() * 8
      const len = 70 + rn() * 100
      const sway = (rn() - 0.5) * 16
      let leaves = ''
      for (let y = 18; y < len; y += 8) leaves += `<ellipse cx="${f(x + sway * (y / len))}" cy="${f(y)}" rx="2.4" ry="5.4" fill="${['#9ccf6a', '#7fb855', '#b5dc86'][Math.floor(rn() * 3)]}" transform="rotate(${f(sway * 2)} ${f(x)} ${f(y)})"/>`
      return `<g class="willow" style="transform-origin:${f(x)}px 0;animation-delay:${f(rn() * 3)}s"><path d="M${f(x)} -4 Q${f(x + sway)} ${f(len / 2)} ${f(x + sway * 1.4)} ${f(len)}" stroke="#7a9a4a" stroke-width="1.4" fill="none"/>${leaves}</g>`
    }).join('')
    const palm = (x, y, s, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M0 0 C-3 -20 3 -44 -2 -66" stroke="#8a6a3a" stroke-width="5" fill="none"/>${[-70, -40, -10, 20, 50, 80].map((a, i) => `<path d="M-2 -66 C${8 + i} -80 ${24 + i * 2} -80 ${36 + i * 2} -66 C24 -72 12 -70 -2 -66Z" fill="${['#3f8f4a', '#4fa056', '#2f7a3c'][i % 3]}" transform="rotate(${a} -2 -66)"/>`).join('')}</g>`
    const lamps = [[316, 22], [348, 40]].map(([x, y]) => `<g class="willow" style="transform-origin:${x}px 0"><path d="M${x} 0 V${y}" stroke="#7a6a3a" stroke-width="1.4"/><path d="M${x - 11} ${y} C${x - 13} ${y + 22} ${x + 13} ${y + 22} ${x + 11} ${y}Z" fill="#c8932f" stroke="#8a6320" stroke-width="1"/><path d="M${x - 8} ${y + 4} V${y + 16} M${x} ${y + 4} V${y + 18} M${x + 8} ${y + 4} V${y + 16}" stroke="#8a6320" stroke-width="1"/><circle cx="${x}" cy="${y + 16}" r="3" fill="#ffd36b"/></g>`).join('')
    const sf = (pts, seed) => pts.map(([x, y, r], i) => sunflower(x, y, r, seed + i)).join('')
    const bush = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${f(rx * 0.55)}" fill="#fdfcf6"/><ellipse cx="${cx - 4}" cy="${cy - 3}" rx="${f(rx * 0.7)}" ry="${f(rx * 0.36)}" fill="#fff"/>`
    return svg(
      'haldi',
      `
      <g class="willow-top"><path d="M-40 14 C60 2 160 16 260 6 C320 2 370 14 400 8" stroke="#6b4a2a" stroke-width="8" fill="none"/>${willow}${lamps}</g>
      <path d="M-40 380 C60 372 160 378 260 372 C330 368 380 376 400 372 V420H-40Z" fill="#8fc27a"/>
      ${Array.from({ length: 13 }, (_, i) => `<circle cx="${f(-20 + i * 34)}" cy="${f(378 + (i % 2) * 4)}" r="${f(14 + (i % 3) * 3)}" fill="${['#4f9a4a', '#3f8a44', '#63ac58'][i % 3]}"/>`).join('')}
      ${palm(40, 400, 1.15)}${palm(332, 402, 1.0, -1)}
      <rect x="-40" y="396" width="440" height="116" fill="#e9eef2"/><rect x="-40" y="404" width="440" height="100" fill="url(#gPool)"/>
      <g class="shimmer" stroke="#ffffff" stroke-width="1.6" fill="none" opacity=".55"><path d="M0 430 q14 -6 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0"/><path d="M-10 462 q14 -6 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0"/><path d="M10 488 q14 -6 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0"/></g>
      <path d="M330 412 V470 M340 412 V470" stroke="#cfd6dc" stroke-width="3"/><path d="M330 412 q-12 -6 -14 6 M340 412 q-12 -6 -14 6" stroke="#cfd6dc" stroke-width="3" fill="none"/>
      <rect x="-40" y="500" width="440" height="180" fill="url(#gGrass)"/>
      <path d="M-40 500 H400 V510 H-40Z" fill="#dfe6ea"/>
      ${Array.from({ length: 70 }, (_, i) => `<path d="M${f(-40 + rn() * 440)} ${f(520 + rn() * 120)} l2 -6 M${f(-40 + rn() * 440)} ${f(520 + rn() * 120)} l-2 -6" stroke="#3f8a35" stroke-width="1.2" opacity=".5"/>`).join('')}
      ${bush(300, 540, 40)}${bush(60, 554, 34)}
      ${sf([[18, 500, 17], [48, 520, 15], [336, 506, 16], [366, 522, 14]], 2)}
      <!-- pink sofa and the couple -->
      <path d="M64 540 C54 490 70 466 108 464 H252 C290 466 306 490 296 540Z" fill="#d79ab0"/><path d="M74 532 C68 492 82 476 112 474 H248 C278 476 292 492 286 532Z" fill="#e6b2c4"/>
      ${[110, 150, 190, 230, 262].map((x) => `<circle cx="${x}" cy="498" r="3" fill="#cd8aa2"/>`).join('')}
      <rect x="62" y="534" width="236" height="32" rx="12" fill="#d79ab0"/><rect x="70" y="526" width="220" height="22" rx="10" fill="#eec0d0"/>
      <rect x="54" y="500" width="22" height="64" rx="10" fill="#cd8aa2"/><rect x="284" y="500" width="22" height="64" rx="10" fill="#cd8aa2"/>
      <g class="ct" transform="translate(180 546) scale(.94)">${People.seated({ pose: 'haldi', bride: { skirt: '#f7d84a', skirt2: '#e8b81f', choli: '#f4c92a', dup: '#fff2b0', trim: '#d6a21c' }, groom: { kurta: '#f8e24d', jacket: '#f6d52e', pants: '#fbf6e4' } })}</g>
      <rect x="62" y="556" width="236" height="12" rx="6" fill="#d79ab0"/>
      <!-- props -->
      <g transform="translate(24 600)"><path d="M-22 -34 C-24 -10 -12 0 0 0 C12 0 24 -10 22 -34Z" fill="url(#gGold)"/><ellipse cx="0" cy="-34" rx="22" ry="5" fill="#f6c400"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${f(-16 + i * 3 + (i % 3) * 2)}" cy="${f(-40 - (i % 4) * 2)}" r="4" fill="#ffb52e"/>`).join('')}</g>
      ${sf([[110, 560, 15], [250, 566, 14], [150, 590, 16], [300, 590, 15], [210, 598, 17], [70, 596, 15], [350, 598, 17], [16, 580, 18]], 20)}`,
    )
  }

  /* ---------------------------------------------------------------- sangeet, at night */
  function ball(x, y, r, len = 0) {
    const cells = []
    for (let a = -60; a <= 60; a += 30) cells.push(`<ellipse cx="${x}" cy="${y}" rx="${f(r * Math.cos((a * Math.PI) / 180))}" ry="${r}" fill="none" stroke="#7a5410" stroke-width=".8" opacity=".55"/>`)
    for (let k = -2; k <= 2; k++) cells.push(`<path d="M${x - r} ${y + k * r * 0.4} Q${x} ${y + k * r * 0.4 + r * 0.16} ${x + r} ${y + k * r * 0.4}" stroke="#7a5410" stroke-width=".8" fill="none" opacity=".5"/>`)
    return `<g class="ball">${len ? `<path d="M${x} ${y - r - len} V${y - r}" stroke="#d9a940" stroke-width="1.4" opacity=".55"/>` : ''}
      <circle cx="${x}" cy="${y}" r="${f(r * 2)}" fill="url(#gWarm)" opacity=".45"/>
      <circle cx="${x}" cy="${y}" r="${r}" fill="url(#gDisco)"/>${cells.join('')}
      <circle cx="${f(x - r * 0.35)}" cy="${f(y - r * 0.4)}" r="${f(r * 0.16)}" fill="#fff"/>
      ${[[0.5, -0.1], [-0.2, 0.5], [0.2, 0.2]].map(([a, b]) => `<path class="bsp" d="M${f(x + a * r)} ${f(y + b * r - 3)} v6 M${f(x + a * r - 3)} ${f(y + b * r)} h6" stroke="#fff" stroke-width="1.2"/>`).join('')}</g>`
  }

  function hands() {
    const hand = (x, y, rot = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-22 40 C-24 18 -18 4 -8 0 L10 0 C20 4 24 18 22 40Z" fill="#f09a76"/><path d="M-10 4 C-12 -6 -6 -12 -2 -4 M0 4 C-1 -8 6 -12 8 -2 M10 6 C12 -2 18 -4 16 6" stroke="#f09a76" stroke-width="6" fill="none" stroke-linecap="round"/></g>`
    const phone = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-14" y="-40" width="28" height="48" rx="5" fill="#f6f6f4" stroke="#bdbdb8" stroke-width="1"/><rect x="-11" y="-36" width="22" height="38" rx="3" fill="#dfe9f2"/><circle cx="0" cy="4" r="1.6" fill="#bdbdb8"/></g>`
    const cam = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-24" y="-16" width="48" height="30" rx="5" fill="#1b1b20"/><rect x="-18" y="-10" width="36" height="20" rx="3" fill="#6fc3ee"/><rect x="-10" y="-22" width="18" height="8" rx="2" fill="#1b1b20"/></g>`
    return `<g class="hands">
      <path d="M-40 640 V600 C20 590 80 596 140 604 C200 596 260 590 320 598 C360 602 380 606 400 600 V640Z" fill="#e9eef6"/>
      ${phone(108, 554, -8)}${phone(222, 548, 8)}
      ${hand(100, 580, -8)}${hand(230, 576, 8)}${cam(112, 626)}${cam(188, 630)}${cam(262, 626)}
      ${hand(60, 618, 0, 0.9)}${hand(150, 624, 0, 0.9)}${hand(230, 622, 0, 0.9)}${hand(310, 612, 12, 0.9)}
    </g>`
  }

  function sangeet() {
    const rn = rng(5)
    const stars = Array.from({ length: 60 }, (_, i) => `<circle class="star" cx="${f(-40 + rn() * 440)}" cy="${f(rn() * 460)}" r="${f(0.6 + rn() * 1.4)}" fill="#fff" style="animation-delay:${f(rn() * 4)}s"/>`).join('')
    const marquee = (x, flip) => {
      const pts = []
      for (let a = 0; a <= 180; a += 12) pts.push([x + Math.cos((a * Math.PI) / 180) * 62 * flip, 440 - Math.sin((a * Math.PI) / 180) * 62])
      for (let y = 440; y < 520; y += 12) pts.push([x + 62 * flip, y], [x - 62 * flip, y])
      return `<path d="M${x - 62 * flip} 520 V440 A62 62 0 0 ${flip > 0 ? 1 : 0} ${x + 62 * flip} 440 V520" stroke="#a4553a" stroke-width="12" fill="none"/>${bulbRow(pts, 4, 1.8)}`
    }
    const strings = [
      [[-40, 16], [60, 62], [150, 20]],
      [[150, 20], [250, 70], [400, 14]],
      [[-40, 60], [90, 100], [220, 58]],
    ]
    return svg(
      'sang',
      `
      ${stars}
      ${strings.map(([a, c, b]) => `<path d="M${a} Q${c} ${b}" stroke="#6b4a30" stroke-width=".8" fill="none" opacity=".6"/>${bulbRow(swag(a, c, b, 11), 7, 2)}`).join('')}
      ${ball(270, 322, 22, 300)}${ball(58, 336, 17, 312)}
      <path d="M-40 520 H400 V660H-40Z" fill="#14122e"/><path d="M-40 520 H400" stroke="#6b4a8a" stroke-width="2"/>
      <ellipse cx="190" cy="560" rx="170" ry="20" fill="#2a2058" opacity=".7"/>
      ${marquee(30, 1)}${marquee(340, -1)}
      <!-- popcorn cart -->
      <g transform="translate(-6 0)"><rect x="-4" y="392" width="128" height="22" fill="#a4553a"/><path d="M-4 392 H124 L112 372 H8Z" fill="#c4452a"/>
        <path d="M6 392 L12 372 M24 392 L30 372 M42 392 L48 372 M60 392 L66 372 M78 392 L84 372 M96 392 L102 372" stroke="#f6e8cc" stroke-width="6"/>
        <text x="60" y="408" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-weight="700" font-size="14" fill="#fff3d0" letter-spacing="2">POPCORN</text>
        <rect x="8" y="414" width="104" height="92" fill="#8f2e1c"/><rect x="16" y="422" width="88" height="62" fill="#ffd55a"/><rect x="16" y="422" width="88" height="62" fill="url(#gWarm)" opacity=".6"/>
        ${Array.from({ length: 34 }, (_, i) => `<circle cx="${f(22 + rn() * 76)}" cy="${f(430 + rn() * 50)}" r="${f(3 + rn() * 2.4)}" fill="#fff6d6" stroke="#f1c860" stroke-width=".8"/>`).join('')}
        <circle cx="30" cy="506" r="14" fill="#2a1a12"/><circle cx="30" cy="506" r="7" fill="#c8932f"/><circle cx="92" cy="506" r="14" fill="#2a1a12"/><circle cx="92" cy="506" r="7" fill="#c8932f"/>
        ${[12, 28, 44, 60, 76, 92, 108].map((x) => `<circle cx="${x}" cy="378" r="2" fill="#fff6c0"/>`).join('')}
        ${rose(18, 366, 1.4, '#e84a5a', '#f9a3ad')}${rose(40, 360, 1.2, '#f4a3bb', '#fde1e8')}${rose(70, 364, 1.3, '#e84a5a', '#f9a3ad')}${rose(94, 362, 1.1, '#fff', '#fdecef')}
        ${Array.from({ length: 16 }, (_, i) => `<circle cx="${f(10 + i * 7)}" cy="${f(366 - (i % 3) * 4)}" r="2.6" fill="#fff"/>`).join('')}</g>
      <!-- NOW SHOWING -->
      <g transform="translate(262 380)"><rect x="0" y="0" width="86" height="62" rx="3" fill="#b3122e" stroke="#7a0d1e" stroke-width="2"/><rect x="6" y="6" width="74" height="50" fill="#f4eee0"/>
        ${bulbRow(Array.from({ length: 9 }, (_, i) => [4 + i * 9.5, 2]).concat(Array.from({ length: 9 }, (_, i) => [4 + i * 9.5, 60])), 8, 1.4)}
        <text x="43" y="22" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-weight="700" font-size="8.6" fill="#3a1520" letter-spacing=".8">NOW SHOWING</text>
        <text x="43" y="38" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-style="italic" font-weight="600" font-size="9" fill="#3a1520">Kirti &amp; Dharmil</text>
        <text x="43" y="50" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-weight="700" font-size="9" fill="#b3122e" letter-spacing="1.4">SANGEET</text>
        <rect x="38" y="62" width="10" height="64" fill="#5a2f1c"/></g>
      <g class="ct" transform="translate(196 536) scale(1.0)">${People.dip()}</g>
      ${hands()}`,
    )
  }

  /* ---------------------------------------------------------------- wedding fireworks, inside the arch */
  function fireworks() {
    const burst = (x, y, r, c1, c2, delay, rays = 22) => {
      let s = ''
      for (let i = 0; i < rays; i++) {
        const a = (i / rays) * Math.PI * 2
        const r0 = r * 0.2
        s += `<path d="M${f(Math.cos(a) * r0)} ${f(Math.sin(a) * r0)} L${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}" stroke="${i % 2 ? c1 : c2}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="${f(r * 0.5)} ${f(r)}"/><circle cx="${f(Math.cos(a) * r * 1.05)}" cy="${f(Math.sin(a) * r * 1.05)}" r="1.5" fill="${i % 2 ? c2 : c1}"/>`
      }
      return `<g transform="translate(${x} ${y})"><g class="burst" style="animation-delay:${delay}s">${s}</g></g>`
    }
    return svg('fw', `${burst(120, 224, 46, '#d9a06a', '#f2c14e', 0)}${burst(236, 188, 52, '#e4789c', '#f6d9e2', 1.3)}${burst(180, 270, 36, '#f2c14e', '#fff3c0', 2.4)}${burst(86, 150, 30, '#e4789c', '#f2c14e', 3.2)}${burst(272, 262, 34, '#d9a06a', '#e4789c', 0.7)}`)
  }

  /* ---------------------------------------------------------------- the wedding: palace, fire and the couple (from art.js) */
  function wedding() {
    const land = Art.land()
    const frame = Art.frame()
    return {
      back: land.back,
      garden: land.garden,
      front: land.front,
      arch: frame.arch,
      lights: frame.lights,
      glow: Art.glow(),
      fireworks: fireworks(),
    }
  }

  function defs() {
    return `${Art.defs()}${People.defs()}`
  }

  return { defs, garden, swing, engagement, venue, mandap, haldi, sangeet, wedding }
})()
